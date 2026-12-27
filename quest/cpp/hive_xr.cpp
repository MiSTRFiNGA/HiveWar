// HiVE WAR, native Quest host (OpenXR, GLES). Built from the Cul-de-Sac Siege host (the Quest reference).
// The Java activity runs the game page from the APK's assets in a WebView. This library:
//   * runs the OpenXR session on its own thread,
//   * makes an Android-surface swapchain and hands its Surface to Java, which draws the WebView into it every
//     vsync; that surface is the game screen, a world-locked quad,
//   * renders the 3D views (views.h: chase / tabletop / first person / flat, right thumbstick click cycles) from the scene
//     the page publishes through quest_scene.js (scene3d.h), plus the logo grab handles, into stereo eye swapchains,
//   * reads the Touch controllers through QuestPad (remappable bindings + the hold-both-sticks menu with the cheat
//     rows) and publishes the mapped controls as JSON that quest.js pulls through QuestNative.pad(). In the 3D
//     views the sticks are turned so "up" is away from you, and first person aims where the right controller points.
#include <EGL/egl.h>
#include <EGL/eglext.h>
#include <GLES3/gl3.h>
#include <GLES2/gl2ext.h>
#include <android/log.h>
#include <jni.h>
#include <unistd.h>

#define XR_USE_PLATFORM_ANDROID
#define XR_USE_GRAPHICS_API_OPENGL_ES
#include <openxr/openxr.h>
#include <openxr/openxr_platform.h>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <iterator>
#include <mutex>
#include <stdexcept>
#include <string>
#include <thread>
#include <vector>

#include "questpad/questpad.h"
#include "questpad/questpad_xr.h"
#include "forge_link.h"
#include "effects.h"
#include "fireworks_draw.h"
#include "scene3d.h"
#include "scene_setup.h"
#include "snapshot_host.h"
#include "views.h"
#include "vr_page.h"
#include "xr_math.h"

#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, "HiveWarVR", __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", __VA_ARGS__)

namespace
{
// The WebView's size in Java (MainActivity). HIVE_CITY is the test app with the 3D city: a wide screen, no other views.
#ifdef HIVE_CITY
constexpr int kScreenPixelsW = 2560, kScreenPixelsH = 1280;  // two eyes side by side in VR
#else
constexpr int kScreenPixelsW = 1080, kScreenPixelsH = 1920;
#endif
constexpr float kHandleHeightM = 0.07f;
struct Crop  // a part of the game screen, in canvas px (top-left origin)
{
  int x, y, w, h;
};

bool HasExtension(const char* name)
{
  uint32_t n = 0;
  if (XR_FAILED(xrEnumerateInstanceExtensionProperties(nullptr, 0, &n, nullptr)))
    return false;
  std::vector<XrExtensionProperties> list(n, {XR_TYPE_EXTENSION_PROPERTIES});
  if (XR_FAILED(xrEnumerateInstanceExtensionProperties(nullptr, n, &n, list.data())))
    return false;
  return std::any_of(list.begin(), list.end(),
                     [&](const XrExtensionProperties& e) { return !std::strcmp(e.extensionName, name); });
}

// First person: which way a shot goes for where the right controller points. Aiming low means "that spot on the
// ground", so the shot heads from you (the stage origin) toward where the ray meets the ground; that keeps a
// monster at your feet shootable. A level or raised aim uses the ray's flat direction. -> false: no direction.
bool AimOnGround(const XrPosef& aim, float& dx, float& dz)
{
  const xm::Mat r = xm::Rotation(aim.orientation);
  const float ax = -r[8], ay = -r[9], az = -r[10];
  float hx = ax, hz = az;
  if (ay < -0.15f)
  {
    const float t = (-views::Views::kEyeM - aim.position.y) / ay;
    if (t > 0)
    {
      hx = aim.position.x + ax * t;
      hz = aim.position.z + az * t;
    }
  }
  float len = std::hypot(hx, hz);
  if (len < 0.05f)  // straight down at your own feet: the controller's top points the way you mean
  {
    hx = r[4];
    hz = r[6];
    len = std::hypot(hx, hz);
  }
  if (len < 1e-3f)
    return false;
  dx = hx / len;
  dz = hz / len;
  return true;
}

// Laser pointer: where the right controller's aim ray meets the game screen quad. -> false when it misses.
// u, v: 0..1 across the screen, v down (page convention). The quad lies in its local XY plane facing +Z.
bool PointAtScreen(const XrPosef& aim, const views::QuadPlacement& quad, float& u, float& v)
{
  const xm::Mat r = xm::Rotation(aim.orientation);
  const xm::Mat inv = xm::InversePose(quad.pose);
  const XrVector3f o = xm::Apply(inv, aim.position.x, aim.position.y, aim.position.z);
  const XrVector3f tip = xm::Apply(inv, aim.position.x - r[8], aim.position.y - r[9], aim.position.z - r[10]);
  const float dx = tip.x - o.x, dy = tip.y - o.y, dz = tip.z - o.z;
  if (dz > -1e-4f || o.z <= 0)  // pointing away from the screen, or standing behind it
    return false;
  const float t = -o.z / dz;
  const float w = quad.width, h = quad.width * views::Views::kScreenAspect;
  u = (o.x + dx * t) / w + 0.5f;
  v = 0.5f - (o.y + dy * t) / h;
  return u >= 0 && u <= 1 && v >= 0 && v <= 1;
}
using views::kStatePlay;
constexpr float kGadgetTipM = 0.205f;  // the weapon's tip along the aim ray (effects.cpp DrawGadget)
constexpr double kClickMaxSeconds = 0.6;  // a right-stick click shorter than this (alone) cycles the view
// Tabletop and first person need this game's own 3D world (quest_scene.js + scene3d); until then the view stays flat.
#ifdef HIVE_CITY
constexpr bool k3DViewsReady = false;
#else
constexpr bool k3DViewsReady = true;
#endif
constexpr float kStartX = 270, kStartY = views::kSquadY;  // the squad's spot in the lane before the first frame (quest_scene.js)
// Movement feel in the 3D views. The flat game moves 170 px/s, about 9.5 m/s at first-person scale, so walking
// tops out lower there unless the left stick is clicked in (sprint). The page ignores sticks under 0.2.
constexpr float kStickDeadzone = 0.15f, kMinMove = 0.21f, kFpWalk = 0.62f, kMoveCurve = 1.5f;
constexpr float kFollowRate = 28.f;   // 1/s: the camera eases toward the page's (60 Hz) positions at 72 Hz
constexpr float kSnapPx = 120.f;      // further than this is a respawn or a new block: jump, do not glide
constexpr float kLampRadiusPx = 175.f, kViewerGlowPx = 120.f;
constexpr int kMsaaSamples = 4;
constexpr int kPageFramesAhead = 2;   // headset frames between sending the eyes and seeing the page's picture for them

// Eases a position (game px) toward the page's latest value, extrapolating its velocity between page frames
// so first person glides instead of stepping at the page's rate.
struct Follower
{
  float x = 0, y = 0, tx = 0, ty = 0, vx = 0, vy = 0, since = 0;
  bool ready = false;
  void Target(float nx, float ny)
  {
    if (ready && since > 0.004f && std::hypot(nx - tx, ny - ty) < kSnapPx)
    {
      vx = std::clamp((nx - tx) / since, -600.f, 600.f);
      vy = std::clamp((ny - ty) / since, -600.f, 600.f);
    }
    else
      vx = vy = 0;
    if (!ready || std::hypot(nx - x, ny - y) > kSnapPx)
    {
      x = nx;
      y = ny;
    }
    tx = nx;
    ty = ny;
    since = 0;
    ready = true;
  }
  void Step(float dt)
  {
    since += dt;
    const float ahead = std::min(since, 0.05f);
    const float k = std::min(1.f, dt * kFollowRate);
    x += (tx + vx * ahead - x) * k;
    y += (ty + vy * ahead - y) * k;
  }
};

// QuestPad action rows, in this order (ids are the ini keys).
enum Action { kMoveUp, kMoveDown, kMoveLeft, kMoveRight, kAimUp, kAimDown, kAimLeft, kAimRight,
              kFire, kSwap, kItem, kPause, kActionCount };
// QuestPad settings rows. Cheats, items and spawning are on the page's Forge screen (test_tools.js).
enum Setting { kPassthrough };

void Check(XrResult r, const char* what)
{
  if (XR_FAILED(r))
    throw std::runtime_error(std::string(what) + " failed: " + std::to_string(int(r)));
}
#define XR(call) Check(call, #call)

template <class T> T Proc(XrInstance instance, const char* name)
{
  PFN_xrVoidFunction f = nullptr;
  Check(xrGetInstanceProcAddr(instance, name, &f), name);
  return reinterpret_cast<T>(f);
}

double Seconds()
{
  return std::chrono::duration<double>(std::chrono::steady_clock::now().time_since_epoch()).count();
}

struct Shared
{
  JavaVM* vm = nullptr;
  jobject activity = nullptr;  // global ref
  std::string files;           // external files dir
  std::atomic<bool> resumed{false};
  std::atomic<bool> quit{false};
  std::atomic<bool> page_vr{false};  // the page draws for both eyes and Java sends that to vr_page's texture
  std::mutex lock;             // guards the strings below
  std::string pad_json = "{}";
  int pad_eyes = 0;                  // the eyes' number inside pad_json (vr_page.h) ...
  int eyes_taken = 0;                // ... and the last one the page picked up
  std::string world_text, frame_text;
  std::vector<std::string> forge_text;  // what the Forge screen asked for, oldest first
  std::vector<std::string> rockets;     // fireworks for a cleared level (fireworks.h), oldest first
  uint64_t world_seq = 0, frame_seq = 0;
} g;

// Pictures for the 3D scene come from Java (BitmapFactory over the APK's game/assets; "@logo" = the handle logo).
bool LoadImage(JNIEnv* env, const std::string& path, scene::Image& out)
{
  jclass cls = env->GetObjectClass(g.activity);
  jmethodID m = env->GetStaticMethodID(cls, "loadImage", "(Ljava/lang/String;)[I");
  jstring js = env->NewStringUTF(path.c_str());
  auto arr = static_cast<jintArray>(env->CallStaticObjectMethod(cls, m, js));
  env->DeleteLocalRef(js);
  env->DeleteLocalRef(cls);
  if (env->ExceptionCheck())
  {
    env->ExceptionDescribe();
    env->ExceptionClear();
    return false;
  }
  if (!arr)
    return false;
  const jsize n = env->GetArrayLength(arr);
  jint* p = env->GetIntArrayElements(arr, nullptr);
  const bool ok = n >= 2 && p[0] > 0 && p[1] > 0 && n == 2 + p[0] * p[1];
  if (ok)
  {
    out.width = p[0];
    out.height = p[1];
    out.rgba.resize(size_t(out.width) * out.height * 4);
    for (jsize i = 0; i < out.width * out.height; ++i)
    {
      const uint32_t argb = uint32_t(p[2 + i]);
      uint8_t* d = &out.rgba[size_t(i) * 4];
      d[0] = uint8_t(argb >> 16); d[1] = uint8_t(argb >> 8); d[2] = uint8_t(argb); d[3] = uint8_t(argb >> 24);
    }
  }
  env->ReleaseIntArrayElements(arr, p, JNI_ABORT);
  env->DeleteLocalRef(arr);
  return ok;
}

class Host
{
public:
  void Run();

private:
  struct Eye
  {
    XrSwapchain swapchain = XR_NULL_HANDLE;
    std::vector<XrSwapchainImageOpenGLESKHR> images;
    int32_t width = 0, height = 0;
    GLuint fbo = 0, depth = 0;
  };
  PFNGLFRAMEBUFFERTEXTURE2DMULTISAMPLEEXTPROC fb_tex_ms_ = nullptr;
  PFNGLRENDERBUFFERSTORAGEMULTISAMPLEEXTPROC rb_ms_ = nullptr;
  int samples_ = 1;

  void InitXr(JNIEnv* env);
  void InitGraphics();
  void InitInputs();
  void InitPassthrough();
  void UpdatePassthrough();
  void InitScreen(JNIEnv* env);
  void InitEyes();
  void InitVrPage(JNIEnv* env);
  void LatchVrPage();
  void SendEyes(XrTime time, XrDuration period);
  questpad::Touch ReadTouch();
  views::Hands ReadHands(XrTime time, const questpad::Touch& t);
  void ShapeMove(const questpad::Touch& t, float& x, float& y) const;
  int GatherLights(float fx, float fy, scene::Light* out) const;
  bool LocatePose(XrSpace space, XrTime time, XrPosef& out);
  void TakeScene();
  void UpdateView(const questpad::Touch& t, XrTime time, double now, float dt, bool focused);
  void Follow(float dt);
  void Publish(bool focused);
  void StepFireworks(float dt);
  // `window`: the game screen, when it lies under the eye pictures (fireworks in front of it); null = it lies on top.
  void RenderEyes(const XrView* views, XrCompositionLayerProjectionView* out, const views::QuadPlacement* window);
  void UpdateLaunch();
  const XrCompositionLayerBaseHeader* ScreenQuad(XrCompositionLayerQuad& layer, Crop crop,
                                                 const views::QuadPlacement& at) const;
  questpad::Touch UpdateSnapshot(const questpad::Touch& t, XrTime time, double now, float dt);
  void OpenSnapshot(const std::vector<snapshot::ShownQuad>& shown);
  bool Tick();
  // The game page on the big flat screen: always in the flat view, between rounds in the chase view.
  bool FlatScreenShown() const
  {
    const bool round = frame_.valid && frame_.state == kStatePlay;
    if (vr_now_)
      return false;
    return views_.mode() == views::Mode::Flat || (views_.mode() == views::Mode::Chase && !round);
  }
  XrPath Path(const char* p)
  {
    XrPath out;
    XR(xrStringToPath(instance_, p, &out));
    return out;
  }

  JNIEnv* env_ = nullptr;
  XrInstance instance_ = XR_NULL_HANDLE;
  XrSystemId system_ = XR_NULL_SYSTEM_ID;
  XrSession session_ = XR_NULL_HANDLE;
  XrSpace local_ = XR_NULL_HANDLE, head_space_ = XR_NULL_HANDLE, aim_[2]{}, grip_[2]{};
  XrSessionState state_ = XR_SESSION_STATE_UNKNOWN;
  bool running_ = false;
  EGLDisplay display_ = EGL_NO_DISPLAY;
  EGLConfig config_ = nullptr;
  EGLContext context_ = EGL_NO_CONTEXT;
  EGLSurface pbuffer_ = EGL_NO_SURFACE;
  XrActionSet action_set_ = XR_NULL_HANDLE;
  XrAction buttons_[11] = {};
  XrAction sticks_[2] = {};
  XrAction aim_pose_ = XR_NULL_HANDLE, grip_pose_ = XR_NULL_HANDLE;
  XrSwapchain screen_ = XR_NULL_HANDLE;
  Eye eyes_[2];
  questpad::Mapper pad_;
  forge::Link forge_;
  bool trigger_ = false;  // either trigger, whatever the buttons are set to: the Forge screen's click
  questpad::MenuLayer menu_;
  // Snapshot markup (snapshot_host.h, from Zelda 1 via Cul-de-Sac): quick click of both sticks -> photo to draw on.
  snapshot::Chord chord_;
  snapshot::Panel snap_;
  bool snap_pending_ = false, snap_hold_ = false;
  double snap_cmd_at_ = 0;
  std::vector<uint8_t> snap_eye_;
  int snap_w_ = 0, snap_h_ = 0;
  xm::Mat snap_vp_{};
  views::Views views_;
  vr_page::Page vr_page_;
  bool vr_now_ = false;
  XrTime reseat_at_ = 0;             // the player pressed recenter: sit again from this moment
  std::string eyes_json_;            // the eyes for the page's next picture
  float vr_transform_[16] = {1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1};
  jmethodID latch_vr_ = nullptr;
  jfloatArray latch_out_ = nullptr;
  scene::Scene3D scene_;
  fx::Effects effects_;
  fireworks::Show show_;
  fireworks::Renderer show_draw_;
  std::vector<fireworks::Sprite> show_sprites_;
  scene::Frame frame_;
  Follower cam_, viewer_;
  views::Hands hands_;
  XrPosef right_aim_{{0, 0, 0, 1}, {0, 0, 0}};
  bool right_aim_valid_ = false;
  bool point_valid_ = false;  // the laser pointer is on the game screen
  // Passthrough (XR_FB_passthrough): the room behind the tabletop board. Unavailable -> the sky instead.
  XrPassthroughFB passthrough_ = XR_NULL_HANDLE;
  XrPassthroughLayerFB passthrough_layer_ = XR_NULL_HANDLE;
  bool passthrough_on_ = false, passthrough_running_ = false;
  PFN_xrPassthroughStartFB pt_start_ = nullptr;
  PFN_xrPassthroughPauseFB pt_pause_ = nullptr;
  PFN_xrPassthroughLayerResumeFB pt_layer_resume_ = nullptr;
  PFN_xrPassthroughLayerPauseFB pt_layer_pause_ = nullptr;
  float point_u_ = 0, point_v_ = 0;
  uint64_t world_seen_ = 0, frame_seen_ = 0;
  XrPosef head_{{0, 0, 0, 1}, {0, 0, 0}};
  float head_yaw_ = 0;
  float player_x_ = kStartX, player_y_ = kStartY;
  // mapped controls for the page
  float move_x_ = 0, move_y_ = 0, aim_x_ = 0, aim_y_ = 0;
  // right-stick click
  bool r_was_ = false, click_spoiled_ = false;
  double r_down_at_ = 0;
  XrTime last_time_ = 0;
  double stats_at_ = 0;
  int stats_frames_ = 0;
};

void Host::InitGraphics()
{
  XrGraphicsRequirementsOpenGLESKHR req{XR_TYPE_GRAPHICS_REQUIREMENTS_OPENGL_ES_KHR};
  XR(Proc<PFN_xrGetOpenGLESGraphicsRequirementsKHR>(instance_, "xrGetOpenGLESGraphicsRequirementsKHR")(
      instance_, system_, &req));
  display_ = eglGetDisplay(EGL_DEFAULT_DISPLAY);
  if (display_ == EGL_NO_DISPLAY || !eglInitialize(display_, nullptr, nullptr))
    throw std::runtime_error("EGL initialize failed");
  const EGLint attrs[] = {EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT_KHR, EGL_SURFACE_TYPE, EGL_PBUFFER_BIT,
                          EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_ALPHA_SIZE, 8, EGL_NONE};
  EGLint n = 0;
  if (!eglChooseConfig(display_, attrs, &config_, 1, &n) || n != 1)
    throw std::runtime_error("EGL config failed");
  const EGLint ca[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE};
  context_ = eglCreateContext(display_, config_, EGL_NO_CONTEXT, ca);
  const EGLint pa[] = {EGL_WIDTH, 16, EGL_HEIGHT, 16, EGL_NONE};
  pbuffer_ = eglCreatePbufferSurface(display_, config_, pa);
  if (context_ == EGL_NO_CONTEXT || pbuffer_ == EGL_NO_SURFACE ||
      !eglMakeCurrent(display_, pbuffer_, pbuffer_, context_))
    throw std::runtime_error("EGL context failed");
}

void Host::InitXr(JNIEnv* env)
{
  auto loader = Proc<PFN_xrInitializeLoaderKHR>(XR_NULL_HANDLE, "xrInitializeLoaderKHR");
  XrLoaderInitInfoAndroidKHR li{XR_TYPE_LOADER_INIT_INFO_ANDROID_KHR};
  li.applicationVM = g.vm;
  li.applicationContext = g.activity;
  XR(loader(reinterpret_cast<XrLoaderInitInfoBaseHeaderKHR*>(&li)));
  const char* exts[] = {XR_KHR_ANDROID_CREATE_INSTANCE_EXTENSION_NAME, XR_KHR_OPENGL_ES_ENABLE_EXTENSION_NAME,
                        XR_KHR_ANDROID_SURFACE_SWAPCHAIN_EXTENSION_NAME, XR_FB_PASSTHROUGH_EXTENSION_NAME};
  XrInstanceCreateInfoAndroidKHR ai{XR_TYPE_INSTANCE_CREATE_INFO_ANDROID_KHR};
  ai.applicationVM = g.vm;
  ai.applicationActivity = g.activity;
  XrInstanceCreateInfo ci{XR_TYPE_INSTANCE_CREATE_INFO};
  ci.next = &ai;
  std::strcpy(ci.applicationInfo.applicationName, "HiVE WAR VR");
  ci.applicationInfo.applicationVersion = 2;
  ci.applicationInfo.apiVersion = XR_MAKE_VERSION(1, 0, 0);
  ci.enabledExtensionCount = HasExtension(XR_FB_PASSTHROUGH_EXTENSION_NAME) ? 4 : 3;
  ci.enabledExtensionNames = exts;
  XR(xrCreateInstance(&ci, &instance_));
  XrSystemGetInfo si{XR_TYPE_SYSTEM_GET_INFO};
  si.formFactor = XR_FORM_FACTOR_HEAD_MOUNTED_DISPLAY;
  XR(xrGetSystem(instance_, &si, &system_));
  InitGraphics();
  XrGraphicsBindingOpenGLESAndroidKHR binding{XR_TYPE_GRAPHICS_BINDING_OPENGL_ES_ANDROID_KHR};
  binding.display = display_;
  binding.config = config_;
  binding.context = context_;
  XrSessionCreateInfo sci{XR_TYPE_SESSION_CREATE_INFO};
  sci.next = &binding;
  sci.systemId = system_;
  XR(xrCreateSession(instance_, &sci, &session_));
  XrReferenceSpaceCreateInfo space{XR_TYPE_REFERENCE_SPACE_CREATE_INFO};
  space.poseInReferenceSpace.orientation.w = 1;
  space.referenceSpaceType = XR_REFERENCE_SPACE_TYPE_LOCAL;
  XR(xrCreateReferenceSpace(session_, &space, &local_));
  space.referenceSpaceType = XR_REFERENCE_SPACE_TYPE_VIEW;
  XR(xrCreateReferenceSpace(session_, &space, &head_space_));
  InitInputs();
  using namespace questpad;
  pad_.SetLogger([](const std::string& s) { LOGI("[input] %s", s.c_str()); });
  const std::vector<ActionDef> actions{{"MoveUp", "Move up (3D views)", kLStickUp},
                                       {"MoveDown", "Move down (3D views)", kLStickDown},
                                       {"MoveLeft", "Steer left", kLStickLeft},
                                       {"MoveRight", "Steer right", kLStickRight},
                                       {"AimUp", "Aim up (3D views)", kRStickUp},
                                       {"AimDown", "Aim down (3D views)", kRStickDown},
                                       {"AimLeft", "Aim left (first person: turn)", kRStickLeft},
                                       {"AimRight", "Aim right (first person: turn)", kRStickRight},
                                       {"Fire", "Tap where you point / start", kRTrigger, kLTrigger},
                                       {"Swap", "Tap (second button)", kA},
                                       {"Item", "Back", kB, kX},
                                       {"Pause", "Pause", kY, kMenu}};
  const std::string ini = g.files + "/logs/questpad.ini";
  const auto load = [this, ini, actions] {
    pad_.Init(ini, "HiVE WAR", actions, {{"Passthrough", "Passthrough on the tabletop (your room)", true}});
  };
  load();
  forge_.Init(ini, actions, load);
  if (!snap_.Init(session_, local_))
    LOGE("snapshot panel unavailable");
  if (!menu_.Init(session_, local_))
    throw std::runtime_error("QuestPad menu layer failed");
  InitPassthrough();
  InitScreen(env);
  InitEyes();
  InitVrPage(env);
  if (!scene_.Init([this](const std::string& path, scene::Image& img) { return LoadImage(env_, path, img); }))
    throw std::runtime_error("scene shaders failed");
  if (!effects_.Init())
    throw std::runtime_error("effects shaders failed");
  if (!show_draw_.Init())
    throw std::runtime_error("fireworks shaders failed");
  views_.Load(g.files);
  LOGI("ready: screen %dx%d px, eyes %dx%d x%d MSAA, view %s", kScreenPixelsW, kScreenPixelsH, eyes_[0].width,
       eyes_[0].height, samples_, views::Name(views_.mode()));
}

void Host::InitInputs()
{
  XrActionSetCreateInfo si{XR_TYPE_ACTION_SET_CREATE_INFO};
  std::strcpy(si.actionSetName, "hivewar");
  std::strcpy(si.localizedActionSetName, "HiVE WAR controls");
  XR(xrCreateActionSet(instance_, &si, &action_set_));
  auto make = [&](const char* n, XrActionType t, XrAction& out, const XrPath* subs = nullptr, uint32_t sub_count = 0) {
    XrActionCreateInfo ci{XR_TYPE_ACTION_CREATE_INFO};
    std::strcpy(ci.actionName, n);
    std::strcpy(ci.localizedActionName, n);
    ci.actionType = t;
    ci.countSubactionPaths = sub_count;
    ci.subactionPaths = subs;
    XR(xrCreateAction(action_set_, &ci, &out));
  };
  const char* names[] = {"a", "b", "x", "y", "menu", "left_click", "right_click",
                         "left_trigger", "right_trigger", "left_grip", "right_grip"};
  const char* paths[] = {"/user/hand/right/input/a/click", "/user/hand/right/input/b/click",
                         "/user/hand/left/input/x/click", "/user/hand/left/input/y/click",
                         "/user/hand/left/input/menu/click", "/user/hand/left/input/thumbstick/click",
                         "/user/hand/right/input/thumbstick/click", "/user/hand/left/input/trigger/value",
                         "/user/hand/right/input/trigger/value", "/user/hand/left/input/squeeze/value",
                         "/user/hand/right/input/squeeze/value"};
  std::vector<XrActionSuggestedBinding> bindings;
  for (int i = 0; i < 11; ++i)
  {
    make(names[i], i < 7 ? XR_ACTION_TYPE_BOOLEAN_INPUT : XR_ACTION_TYPE_FLOAT_INPUT, buttons_[i]);
    bindings.push_back({buttons_[i], Path(paths[i])});
  }
  make("left_stick", XR_ACTION_TYPE_VECTOR2F_INPUT, sticks_[0]);
  make("right_stick", XR_ACTION_TYPE_VECTOR2F_INPUT, sticks_[1]);
  bindings.push_back({sticks_[0], Path("/user/hand/left/input/thumbstick")});
  bindings.push_back({sticks_[1], Path("/user/hand/right/input/thumbstick")});
  const XrPath hands[2] = {Path("/user/hand/left"), Path("/user/hand/right")};
  make("aim_pose", XR_ACTION_TYPE_POSE_INPUT, aim_pose_, hands, 2);
  make("grip_pose", XR_ACTION_TYPE_POSE_INPUT, grip_pose_, hands, 2);
  bindings.push_back({aim_pose_, Path("/user/hand/left/input/aim/pose")});
  bindings.push_back({aim_pose_, Path("/user/hand/right/input/aim/pose")});
  bindings.push_back({grip_pose_, Path("/user/hand/left/input/grip/pose")});
  bindings.push_back({grip_pose_, Path("/user/hand/right/input/grip/pose")});
  XrInteractionProfileSuggestedBinding sb{XR_TYPE_INTERACTION_PROFILE_SUGGESTED_BINDING};
  sb.interactionProfile = Path("/interaction_profiles/oculus/touch_controller");
  sb.countSuggestedBindings = uint32_t(bindings.size());
  sb.suggestedBindings = bindings.data();
  XR(xrSuggestInteractionProfileBindings(instance_, &sb));
  XrSessionActionSetsAttachInfo at{XR_TYPE_SESSION_ACTION_SETS_ATTACH_INFO};
  at.countActionSets = 1;
  at.actionSets = &action_set_;
  XR(xrAttachSessionActionSets(session_, &at));
  for (int i = 0; i < 2; ++i)
  {
    XrActionSpaceCreateInfo asi{XR_TYPE_ACTION_SPACE_CREATE_INFO};
    asi.poseInActionSpace.orientation.w = 1;
    asi.subactionPath = hands[i];
    asi.action = aim_pose_;
    XR(xrCreateActionSpace(session_, &asi, &aim_[i]));
    asi.action = grip_pose_;
    XR(xrCreateActionSpace(session_, &asi, &grip_[i]));
  }
}

void Host::InitPassthrough()
{
  if (!HasExtension(XR_FB_PASSTHROUGH_EXTENSION_NAME))
  {
    LOGE("passthrough: extension missing; the tabletop uses the sky");
    return;
  }
  try
  {
    auto create = Proc<PFN_xrCreatePassthroughFB>(instance_, "xrCreatePassthroughFB");
    auto create_layer = Proc<PFN_xrCreatePassthroughLayerFB>(instance_, "xrCreatePassthroughLayerFB");
    pt_start_ = Proc<PFN_xrPassthroughStartFB>(instance_, "xrPassthroughStartFB");
    pt_pause_ = Proc<PFN_xrPassthroughPauseFB>(instance_, "xrPassthroughPauseFB");
    pt_layer_resume_ = Proc<PFN_xrPassthroughLayerResumeFB>(instance_, "xrPassthroughLayerResumeFB");
    pt_layer_pause_ = Proc<PFN_xrPassthroughLayerPauseFB>(instance_, "xrPassthroughLayerPauseFB");
    XrPassthroughCreateInfoFB pci{XR_TYPE_PASSTHROUGH_CREATE_INFO_FB};
    XR(create(session_, &pci, &passthrough_));
    XrPassthroughLayerCreateInfoFB lci{XR_TYPE_PASSTHROUGH_LAYER_CREATE_INFO_FB};
    lci.passthrough = passthrough_;
    lci.purpose = XR_PASSTHROUGH_LAYER_PURPOSE_RECONSTRUCTION_FB;
    XR(create_layer(session_, &lci, &passthrough_layer_));
    LOGI("passthrough ready");
  }
  catch (const std::exception& e)
  {
    LOGE("passthrough unavailable: %s", e.what());
    passthrough_ = XR_NULL_HANDLE;
    passthrough_layer_ = XR_NULL_HANDLE;
  }
}

// Runs the passthrough feed only while the tabletop wants it (it costs power and GPU time).
void Host::UpdatePassthrough()
{
  const bool want = passthrough_layer_ != XR_NULL_HANDLE && views_.mode() == views::Mode::Tabletop &&
                    pad_.Setting(kPassthrough);
  if (want != passthrough_running_)
  {
    if (want)
    {
      if (XR_FAILED(pt_start_(passthrough_)) || XR_FAILED(pt_layer_resume_(passthrough_layer_)))
      {
        LOGE("passthrough would not start; the tabletop uses the sky");
        pt_pause_(passthrough_);
        passthrough_layer_ = XR_NULL_HANDLE;  // not tried again this session
        passthrough_on_ = false;
        return;
      }
    }
    else
    {
      pt_layer_pause_(passthrough_layer_);
      pt_pause_(passthrough_);
    }
    passthrough_running_ = want;
    LOGI("passthrough %s", want ? "on" : "off");
  }
  passthrough_on_ = passthrough_running_;
}

void Host::InitScreen(JNIEnv* env)
{
  auto create = Proc<PFN_xrCreateSwapchainAndroidSurfaceKHR>(instance_, "xrCreateSwapchainAndroidSurfaceKHR");
  XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
  info.usageFlags = XR_SWAPCHAIN_USAGE_SAMPLED_BIT | XR_SWAPCHAIN_USAGE_COLOR_ATTACHMENT_BIT;
  info.format = 0;
  // Meta's runtime rejects (XR_ERROR_VALIDATION_FAILURE) surface swapchains whose
  // sample/face/array/mip counts are non-zero; its XrCompositor sample passes 0.
  info.sampleCount = 0;
  info.width = kScreenPixelsW;
  info.height = kScreenPixelsH;
  info.faceCount = 0;
  info.arraySize = 0;
  info.mipCount = 0;
  jobject surface = nullptr;
  XR(create(session_, &info, &screen_, &surface));
  jclass cls = env->GetObjectClass(g.activity);
  jmethodID on_surface = env->GetMethodID(cls, "onScreenSurface", "(Landroid/view/Surface;)V");
  env->CallVoidMethod(g.activity, on_surface, surface);
  env->DeleteLocalRef(cls);
  if (env->ExceptionCheck())
  {
    env->ExceptionDescribe();
    env->ExceptionClear();
    throw std::runtime_error("onScreenSurface threw");
  }
}

// The city's rounds in VR (vr_page.h). Without it the page stays on the flat screen.
void Host::InitVrPage(JNIEnv* env)
{
#ifdef HIVE_CITY
  if (!vr_page_.Init())
  {
    LOGE("vr page: no shader; the round stays on the flat screen");
    return;
  }
  jclass cls = env->GetObjectClass(g.activity);
  env->CallVoidMethod(g.activity, env->GetMethodID(cls, "onVrTexture", "(III)V"), jint(vr_page_.Texture()), jint(kScreenPixelsW),
                      jint(kScreenPixelsH));
  latch_vr_ = env->GetMethodID(cls, "latchVr", "([F)V");
  env->DeleteLocalRef(cls);
  if (env->ExceptionCheck())
  {
    env->ExceptionDescribe();
    env->ExceptionClear();
    latch_vr_ = nullptr;
    return;
  }
  jfloatArray out = env->NewFloatArray(16);
  latch_out_ = static_cast<jfloatArray>(env->NewGlobalRef(out));
  env->DeleteLocalRef(out);
  LOGI("vr page ready");
#else
  (void)env;
#endif
}

// Takes the page's newest picture (this thread owns the texture).
void Host::LatchVrPage()
{
  env_->CallVoidMethod(g.activity, latch_vr_, latch_out_);
  if (env_->ExceptionCheck())
  {
    env_->ExceptionDescribe();
    env_->ExceptionClear();
    return;
  }
  env_->GetFloatArrayRegion(latch_out_, 0, 16, vr_transform_);
}

// The eyes for the page: where they will be when the picture it draws now is seen.
void Host::SendEyes(XrTime time, XrDuration period)
{
  eyes_json_.clear();
  if (!latch_vr_)
    return;
  const bool reseat = reseat_at_ && time >= reseat_at_;
  if (!vr_now_ || reseat)
    vr_page_.Sit(head_.position, views_.Screen(head_.position, frame_.view_w, frame_.view_h).pose.position);
  if (reseat)
    reseat_at_ = 0;
  int taken;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    taken = g.eyes_taken;
  }
  XrViewLocateInfo li{XR_TYPE_VIEW_LOCATE_INFO};
  li.viewConfigurationType = XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO;
  li.displayTime = time + period * kPageFramesAhead;
  li.space = local_;
  XrViewState vs{XR_TYPE_VIEW_STATE};
  XrView views[2] = {{XR_TYPE_VIEW}, {XR_TYPE_VIEW}};
  uint32_t count = 0;
  const XrViewStateFlags need = XR_VIEW_STATE_POSITION_VALID_BIT | XR_VIEW_STATE_ORIENTATION_VALID_BIT;
  if (XR_SUCCEEDED(xrLocateViews(session_, &li, &vs, 2, &count, views)) && count == 2 && (vs.viewStateFlags & need) == need)
    eyes_json_ = "\"eyes\":" + vr_page_.Send(views, taken) + ",";
}

void Host::InitEyes()
{
  uint32_t count = 0;
  XR(xrEnumerateViewConfigurationViews(instance_, system_, XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO, 0, &count,
                                       nullptr));
  std::vector<XrViewConfigurationView> views(count, {XR_TYPE_VIEW_CONFIGURATION_VIEW});
  XR(xrEnumerateViewConfigurationViews(instance_, system_, XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO, count, &count,
                                       views.data()));
  if (count < 2)
    throw std::runtime_error("no stereo views");
  // 4x MSAA resolved on-chip (tile memory), so edges of houses, fences and cutouts stop crawling.
  const char* ext = reinterpret_cast<const char*>(glGetString(GL_EXTENSIONS));
  if (ext && std::strstr(ext, "GL_EXT_multisampled_render_to_texture"))
  {
    fb_tex_ms_ = reinterpret_cast<PFNGLFRAMEBUFFERTEXTURE2DMULTISAMPLEEXTPROC>(
        eglGetProcAddress("glFramebufferTexture2DMultisampleEXT"));
    rb_ms_ = reinterpret_cast<PFNGLRENDERBUFFERSTORAGEMULTISAMPLEEXTPROC>(
        eglGetProcAddress("glRenderbufferStorageMultisampleEXT"));
    if (fb_tex_ms_ && rb_ms_)
      samples_ = kMsaaSamples;
  }
  for (int i = 0; i < 2; ++i)
  {
    Eye& e = eyes_[i];
    e.width = int32_t(views[i].recommendedImageRectWidth);
    e.height = int32_t(views[i].recommendedImageRectHeight);
    XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
    info.usageFlags = XR_SWAPCHAIN_USAGE_COLOR_ATTACHMENT_BIT | XR_SWAPCHAIN_USAGE_SAMPLED_BIT;
    info.format = GL_SRGB8_ALPHA8;
    info.sampleCount = 1;
    info.width = uint32_t(e.width);
    info.height = uint32_t(e.height);
    info.faceCount = 1;
    info.arraySize = 1;
    info.mipCount = 1;
    XR(xrCreateSwapchain(session_, &info, &e.swapchain));
    uint32_t n = 0;
    XR(xrEnumerateSwapchainImages(e.swapchain, 0, &n, nullptr));
    e.images.assign(n, {XR_TYPE_SWAPCHAIN_IMAGE_OPENGL_ES_KHR});
    XR(xrEnumerateSwapchainImages(e.swapchain, n, &n,
                                  reinterpret_cast<XrSwapchainImageBaseHeader*>(e.images.data())));
    glGenFramebuffers(1, &e.fbo);
    glGenRenderbuffers(1, &e.depth);
    glBindRenderbuffer(GL_RENDERBUFFER, e.depth);
    if (samples_ > 1)
      rb_ms_(GL_RENDERBUFFER, samples_, GL_DEPTH_COMPONENT24, e.width, e.height);
    else
      glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, e.width, e.height);
  }
}

questpad::Touch Host::ReadTouch()
{
  XrActiveActionSet active{action_set_, XR_NULL_PATH};
  XrActionsSyncInfo sync{XR_TYPE_ACTIONS_SYNC_INFO};
  sync.countActiveActionSets = 1;
  sync.activeActionSets = &active;
  XR(xrSyncActions(session_, &sync));
  auto boolean = [&](int i) {
    XrActionStateGetInfo gi{XR_TYPE_ACTION_STATE_GET_INFO};
    gi.action = buttons_[i];
    XrActionStateBoolean s{XR_TYPE_ACTION_STATE_BOOLEAN};
    XR(xrGetActionStateBoolean(session_, &gi, &s));
    return bool(s.isActive && s.currentState);
  };
  auto scalar = [&](int i) {
    XrActionStateGetInfo gi{XR_TYPE_ACTION_STATE_GET_INFO};
    gi.action = buttons_[i];
    XrActionStateFloat s{XR_TYPE_ACTION_STATE_FLOAT};
    XR(xrGetActionStateFloat(session_, &gi, &s));
    return s.isActive ? s.currentState : 0.f;
  };
  questpad::Touch t;
  t.a = boolean(0); t.b = boolean(1); t.x = boolean(2); t.y = boolean(3); t.menu = boolean(4);
  t.l_click = boolean(5); t.r_click = boolean(6);
  t.l_trigger = scalar(7); t.r_trigger = scalar(8); t.l_grip = scalar(9); t.r_grip = scalar(10);
  for (int i = 0; i < 2; ++i)
  {
    XrActionStateGetInfo gi{XR_TYPE_ACTION_STATE_GET_INFO};
    gi.action = sticks_[i];
    XrActionStateVector2f s{XR_TYPE_ACTION_STATE_VECTOR2F};
    XR(xrGetActionStateVector2f(session_, &gi, &s));
    if (!s.isActive)
      continue;
    (i ? t.rx : t.lx) = s.currentState.x;
    (i ? t.ry : t.ly) = s.currentState.y;
  }
  return t;
}

bool Host::LocatePose(XrSpace space, XrTime time, XrPosef& out)
{
  XrSpaceLocation loc{XR_TYPE_SPACE_LOCATION};
  if (XR_FAILED(xrLocateSpace(space, local_, time, &loc)))
    return false;
  const XrSpaceLocationFlags need = XR_SPACE_LOCATION_POSITION_VALID_BIT | XR_SPACE_LOCATION_ORIENTATION_VALID_BIT;
  if ((loc.locationFlags & need) != need)
    return false;
  out = loc.pose;
  return true;
}

views::Hands Host::ReadHands(XrTime time, const questpad::Touch& t)
{
  views::Hands h;
  for (int i = 0; i < 2; ++i)
  {
    XrPosef p{};
    h.valid[i] = LocatePose(grip_[i], time, p);
    h.pos[i] = p.position;
    h.rot[i] = p.orientation;
  }
  h.grip[0] = t.l_grip;
  h.grip[1] = t.r_grip;
  return h;
}

// Stick shaping for the 3D views: a dead zone, a curve for fine control, and first person's walking pace.
void Host::ShapeMove(const questpad::Touch& t, float& x, float& y) const
{
  const float m = std::hypot(x, y);
  if (m < kStickDeadzone)
  {
    x = y = 0;
    return;
  }
  const float k = std::min(1.f, (m - kStickDeadzone) / (1 - kStickDeadzone));
  const float top = views_.mode() == views::Mode::FirstPerson && !t.l_click ? kFpWalk : 1.f;
  const float out = kMinMove + (top - kMinMove) * std::pow(k, kMoveCurve);
  x *= out / m;
  y *= out / m;
}

void Host::TakeScene()
{
  std::string world, frame;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    if (g.world_seq != world_seen_)
    {
      world_seen_ = g.world_seq;
      world = g.world_text;
    }
    if (g.frame_seq != frame_seen_)
    {
      frame_seen_ = g.frame_seq;
      frame = g.frame_text;
    }
  }
  if (!world.empty())
  {
    scene_.SetWorld(world);
    effects_.SetWorld(scene_);
  }
  if (!frame.empty())
  {
    frame_ = scene_.ParseFrame(frame);
    effects_.OnFrame(frame_);
    if (frame_.valid)
      cam_.Target(frame_.cam_x, frame_.cam_y);
    if (frame_.has_player)
      viewer_.Target(frame_.player_x, frame_.player_y);
  }
}

// View cycling, handle grabbing, first-person turning, and the controls handed to the page.
void Host::UpdateView(const questpad::Touch& t, XrTime time, double now, float dt, bool focused)
{
  // Right thumbstick click alone and short = next view (holding both sticks is the QuestPad menu).
  if (t.r_click && !r_was_)
  {
    r_down_at_ = now;
    click_spoiled_ = t.l_click || pad_.MenuOpen() || forge_.IsOpen();
  }
  if (t.r_click && (t.l_click || pad_.MenuOpen() || forge_.IsOpen()))
    click_spoiled_ = true;
  if (!t.r_click && r_was_ && !click_spoiled_ && now - r_down_at_ < kClickMaxSeconds && focused && k3DViewsReady)
    views_.Cycle();
  r_was_ = t.r_click;

  hands_ = ReadHands(time, t);
  if (views_.mode() != views::Mode::Flat)
    views_.FollowHead(head_yaw_, dt);
  const bool have_aim = LocatePose(aim_[1], time, right_aim_);
  right_aim_valid_ = views_.mode() == views::Mode::FirstPerson && have_aim;
  // The pointer works wherever the whole game screen is shown (always in flat; between rounds in 3D).
  const bool screen_shown = !vr_now_ && (views_.mode() == views::Mode::Flat || !frame_.valid || frame_.state != kStatePlay);
  point_valid_ = have_aim && screen_shown && !pad_.MenuOpen() &&
                 PointAtScreen(right_aim_, views_.Screen(head_.position, frame_.view_w, frame_.view_h), point_u_, point_v_);

  float lx = pad_.Axis(kMoveRight, kMoveLeft), ly = pad_.Axis(kMoveUp, kMoveDown);
  if (views_.mode() != views::Mode::Flat && views_.mode() != views::Mode::Chase)
    ShapeMove(t, lx, ly);
  const float rx = pad_.Axis(kAimRight, kAimLeft), ry = pad_.Axis(kAimUp, kAimDown);
  views_.StickToGame(lx, ly, head_yaw_, move_x_, move_y_);
  aim_x_ = aim_y_ = 0;
  if (views_.mode() == views::Mode::FirstPerson)
  {
    // Right stick turns (smoothly); the trigger fires where the right controller points.
    views_.Turn(rx, dt);
    float fx = 0, fz = 0;
    if (pad_.Pressed(kFire) && right_aim_valid_ && AimOnGround(right_aim_, fx, fz))
      views_.StageDirToGame(fx, fz, aim_x_, aim_y_);
  }
  else
    views_.StickToGame(rx, ry, head_yaw_, aim_x_, aim_y_);

  if (!focused || pad_.MenuOpen())
  {
    views_.ReleaseGrab();
    return;
  }
  if (FlatScreenShown())
    views_.Grab(hands_, views_.FlatHandles());
  else if (views_.mode() == views::Mode::Tabletop && frame_.valid)
    views_.Grab(hands_, views_.BoardHandles(cam_.x, cam_.y, frame_.view_w, frame_.view_h));
  else
    views_.ReleaseGrab();
}

void Host::Follow(float dt)
{
  cam_.Step(dt);
  viewer_.Step(dt);
  player_x_ = viewer_.ready ? viewer_.x : player_x_;
  player_y_ = viewer_.ready ? viewer_.y : player_y_;
}

// Neon lamps along the lane, a soft glow around the viewer, and the effects' fire and flashes: the nearest few.
int Host::GatherLights(float fx, float fy, scene::Light* out) const
{
  std::vector<scene::Light> all;
  for (auto [x, y] : scene_.Lamps())
  {
    const bool left = x < scene_.LaneMidX();  // the flat game's neon: magenta left, cyan right
    all.push_back({x, scene::kLampHeadPx, y, kLampRadiusPx, left ? 1.0f : 0.15f, left ? 0.25f : 0.85f, left ? 0.8f : 1.0f});
  }
  if (frame_.has_player)
    all.push_back({player_x_, 34, player_y_, kViewerGlowPx, 0.32f, 0.36f, 0.5f});
  effects_.CollectLights(all);
  auto d2 = [&](const scene::Light& l) {
    const float dx = l.x - fx, dz = l.z - fy;
    return dx * dx + dz * dz - l.radius * l.radius;
  };
  std::sort(all.begin(), all.end(), [&](const scene::Light& a, const scene::Light& b) { return d2(a) < d2(b); });
  const int n = std::min<int>(int(all.size()), scene::kMaxLights);
  std::copy(all.begin(), all.begin() + n, out);
  return n;
}

// Mapped controls for quest.js. Sticks go out y-down (screen convention), like a browser gamepad.
// fx/fy: where your head faces, in game coordinates (the radar's facing cone); 0,0 in the flat view.
void Host::Publish(bool focused)
{
  float face_x = 0, face_y = 0;
  if (views_.mode() != views::Mode::Flat)
    views_.StickToGame(0, 1, head_yaw_, face_x, face_y);
  char buf[500];
  std::snprintf(buf, sizeof buf,
                "{\"lx\":%.3f,\"ly\":%.3f,\"rx\":%.3f,\"ry\":%.3f,\"fire\":%d,\"swap\":%d,\"item\":%d,\"pause\":%d,"
                "\"menu\":%d,\"focused\":%d,\"view\":%d,\"fx\":%.3f,\"fy\":%.3f,\"px\":%.4f,\"py\":%.4f,\"tap\":%d,\"room\":%d,",
                move_x_, move_y_, aim_x_, aim_y_, pad_.Pressed(kFire), pad_.Pressed(kSwap), pad_.Pressed(kItem),
                pad_.Pressed(kPause), pad_.MenuOpen() || snap_.IsOpen(), focused, int(views_.mode()), face_x, face_y, point_valid_ ? point_u_ : -1.f,
                point_valid_ ? point_v_ : -1.f, trigger_, pad_.Setting(kPassthrough));
  const std::string json = buf + eyes_json_ + forge_.Json() + "}";
  std::lock_guard<std::mutex> lock(g.lock);
  g.pad_json = json;
  g.pad_eyes = vr_page_.LastSent();
}

// The page's rockets for a cleared level: they burst around your head, toward the game screen.
void Host::StepFireworks(float dt)
{
  std::vector<std::string> lines;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    lines.swap(g.rockets);
  }
  const XrVector3f h = head_.position, s = views_.Screen(h, frame_.view_w, frame_.view_h).pose.position;
  for (const std::string& line : lines)
  {
    fireworks::Launch launch;
    if (line == "clear")
      show_.Clear();
    else if (fireworks::Parse(line, launch))
      show_.Start(launch, {h.x, h.y, h.z}, {s.x, s.y, s.z});
    else
      LOGE("bad rocket: %s", line.c_str());
  }
  show_.Step(dt);
  show_.Sprites({h.x, h.y, h.z}, show_sprites_);
}

void Host::RenderEyes(const XrView* views, XrCompositionLayerProjectionView* out, const views::QuadPlacement* window)
{
  const views::Mode mode = views_.mode();
  views::Setup setup = views::SceneSetup(views_, frame_, cam_.x, cam_.y, player_x_, player_y_, scene_.LaneMidX());
  scene::DrawParams& params = setup.params;
  const bool draw_scene = setup.draw;
  const xm::Mat inv = xm::InverseSimilarity(params.model);
  params.eye = xm::Apply(inv, head_.position.x, head_.position.y, head_.position.z);
  scene::Light lights[scene::kMaxLights];
  params.light_count = draw_scene ? GatherLights(setup.focus_x, setup.focus_y, lights) : 0;
  params.lights = lights;
  if (draw_scene)
    effects_.Prepare(params.eye);
  // The moon sits up to the map's north-west (where the shadows come from); in the tabletop view, ahead-left.
  XrVector3f moon{-0.45f, 0.6f, -0.66f};
  if (mode == views::Mode::FirstPerson)
  {
    const XrVector3f o = xm::Apply(params.model, 0, 0, 0), m = xm::Apply(params.model, -0.55f, 0.62f, -0.42f);
    moon = {m.x - o.x, m.y - o.y, m.z - o.z};
  }
  const float ml = std::max(1e-6f, std::sqrt(moon.x * moon.x + moon.y * moon.y + moon.z * moon.z));
  moon = {moon.x / ml, moon.y / ml, moon.z / ml};
  std::array<XrVector3f, 4> handles{};
  const bool show_handles = FlatScreenShown() || (mode == views::Mode::Tabletop && frame_.valid);
  if (FlatScreenShown())
    handles = views_.FlatHandles();
  else if (show_handles)
    handles = views_.BoardHandles(cam_.x, cam_.y, frame_.view_w, frame_.view_h);

  if (draw_scene)
    scene_.Prepare(frame_, params);
  for (int i = 0; i < 2; ++i)
  {
    Eye& e = eyes_[i];
    uint32_t index = 0;
    XrSwapchainImageAcquireInfo ai{XR_TYPE_SWAPCHAIN_IMAGE_ACQUIRE_INFO};
    XR(xrAcquireSwapchainImage(e.swapchain, &ai, &index));
    XrSwapchainImageWaitInfo wi{XR_TYPE_SWAPCHAIN_IMAGE_WAIT_INFO};
    wi.timeout = XR_INFINITE_DURATION;
    XR(xrWaitSwapchainImage(e.swapchain, &wi));
    glBindFramebuffer(GL_FRAMEBUFFER, e.fbo);
    if (samples_ > 1)
      fb_tex_ms_(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, e.images[index].image, 0, samples_);
    else
      glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, e.images[index].image, 0);
    glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, e.depth);
    glViewport(0, 0, e.width, e.height);
    glClearColor(0, 0, 0, passthrough_on_ ? 0.f : 1.f);  // alpha 0 = your room shows
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
    const xm::Mat vp = xm::Mul(xm::Projection(views[i].fov), xm::InversePose(views[i].pose));
    if (vr_now_)
      vr_page_.Draw(i, views[i], vr_transform_);
    if (mode != views::Mode::Flat && !passthrough_on_)
      effects_.DrawSky(vp, views[i].pose.position, moon);
    if (draw_scene)
    {
      scene_.Draw(vp, params);
      effects_.Draw(xm::Mul(vp, params.model), params.clip, params.fog);
      if (mode == views::Mode::FirstPerson && right_aim_valid_)
        effects_.DrawGadget(vp, right_aim_, frame_.weapon, frame_.firing);  // the squad fires on its own
    }
    if (show_handles)
      scene_.DrawMarkers(vp, handles.data(), 4, head_.position, kHandleHeightM);
    if (window)
      show_draw_.Window(vp, *window);
    show_draw_.Draw(vp, show_sprites_, {head_.position.x, head_.position.y, head_.position.z});
    if (i == 0 && snap_pending_)
    {
      // The snapshot photo: the left eye exactly as drawn (the screen layers are pasted in by OpenSnapshot).
      snap_eye_ = snapshot::ReadFramebuffer(e.width, e.height);
      snap_w_ = e.width;
      snap_h_ = e.height;
      snap_vp_ = vp;
    }
    const GLenum discard = GL_DEPTH_ATTACHMENT;
    glInvalidateFramebuffer(GL_FRAMEBUFFER, 1, &discard);
    glBindFramebuffer(GL_FRAMEBUFFER, 0);
    XrSwapchainImageReleaseInfo ri{XR_TYPE_SWAPCHAIN_IMAGE_RELEASE_INFO};
    XR(xrReleaseSwapchainImage(e.swapchain, &ri));
    out[i] = {XR_TYPE_COMPOSITION_LAYER_PROJECTION_VIEW};
    out[i].pose = views[i].pose;
    out[i].fov = views[i].fov;
    out[i].subImage.swapchain = e.swapchain;
    out[i].subImage.imageRect = {{0, 0}, {e.width, e.height}};
  }
}

// First person: player shots leave the weapon tip (stage metres -> game px through the inverse world model).
void Host::UpdateLaunch()
{
  const bool on = views_.mode() == views::Mode::FirstPerson && right_aim_valid_ && frame_.has_player;
  XrVector3f muzzle{};
  if (on)
  {
    const xm::Mat aim = xm::Mul(xm::Translate(right_aim_.position.x, right_aim_.position.y, right_aim_.position.z),
                                xm::Rotation(right_aim_.orientation));
    const XrVector3f tip = xm::Apply(aim, 0, 0, -kGadgetTipM);
    muzzle = xm::Apply(xm::InverseSimilarity(views_.FirstPersonModel(player_x_, player_y_)), tip.x, tip.y, tip.z);
  }
  effects_.SetLaunch(on, muzzle, frame_.player_x, frame_.player_y);  // shots spawn from the game's player, not the smoothed one
}

// A quad layer showing `crop` of the game screen at `at` (its height follows the crop's aspect).
const XrCompositionLayerBaseHeader* Host::ScreenQuad(XrCompositionLayerQuad& layer, Crop crop,
                                                     const views::QuadPlacement& at) const
{
  layer.space = local_;
  layer.eyeVisibility = XR_EYE_VISIBILITY_BOTH;
  layer.subImage.swapchain = screen_;
  // imageRect counts rows from the bottom (GL); the canvas is drawn flipped into the surface (see MainActivity).
  layer.subImage.imageRect = {{crop.x, kScreenPixelsH - (crop.y + crop.h)}, {crop.w, crop.h}};
  layer.pose = at.pose;
  layer.size = {at.width, at.width * float(crop.h) / float(crop.w)};
  return reinterpret_cast<const XrCompositionLayerBaseHeader*>(&layer);
}

// Snapshot markup input. Returns what the game and QuestPad get this frame: nothing while the panel is open, and
// nothing after it closes until the trigger and buttons that closed it are released (Save must not fire a shot).
questpad::Touch Host::UpdateSnapshot(const questpad::Touch& t, XrTime time, double now, float dt)
{
  // Dev/test over adb: echo open|stroke|save|delete > files/markup_cmd (checked twice a second).
  std::string cmd;
  if (now >= snap_cmd_at_)
  {
    snap_cmd_at_ = now + 0.5;
    const std::string path = g.files + "/markup_cmd";
    if (FILE* f = std::fopen(path.c_str(), "r"))
    {
      char word[16] = {};
      if (std::fscanf(f, "%15s", word) == 1)
        cmd = word;
      std::fclose(f);
      std::remove(path.c_str());
      LOGI("snapshot command: %s", cmd.c_str());
    }
  }
  if (cmd == "open" && !snap_.IsOpen())
    snap_pending_ = true;
  if (!snap_.IsOpen())
  {
    if (chord_.Update(t.l_click, t.r_click, pad_.MenuOpen(), now) && !snap_pending_)
    {
      snap_pending_ = true;
      LOGI("snapshot: both sticks clicked");
    }
  }
  else
  {
    XrPosef aim;
    const bool tracked = LocatePose(aim_[1], time, aim);
    markup::Action a = snap_.Update(tracked ? &aim : nullptr, t, dt);
    if (a == markup::Action::None && !cmd.empty())
      a = snap_.Command(cmd);
    if (a == markup::Action::Saved)
      LOGI("markup saved: %s + %s (%d strokes); game resumed", snap_.Current()->SavedMarked().c_str(),
           snap_.Current()->SavedRaw().c_str(), snap_.Current()->StrokeCount());
    else if (a == markup::Action::Deleted)
      LOGI("markup deleted; game resumed");
    if (a != markup::Action::None)
    {
      snap_.Close();
      snap_hold_ = true;
    }
    return {};
  }
  if (snap_hold_)
  {
    if (t.r_trigger > 0.1f || t.l_trigger > 0.1f || t.a || t.b || t.x || t.y || t.l_click || t.r_click)
      return {};
    snap_hold_ = false;
  }
  return t;
}

// The photo: in the flat view, the game screen itself; in the 3D views, the left eye with the radar, HUD box or
// screen pasted where the compositor showed them. Then the panel opens 1.2 m ahead and the game pauses.
void Host::OpenSnapshot(const std::vector<snapshot::ShownQuad>& shown)
{
  snap_pending_ = false;
  snapshot::Screen screen = snapshot::CaptureScreen(env_, g.activity);
  int w = snap_w_, h = snap_h_;
  std::vector<uint8_t> photo = std::move(snap_eye_);
  snap_eye_.clear();
  if (views_.mode() == views::Mode::Flat && !vr_now_ && screen.w > 0)
  {
    w = screen.w, h = screen.h;
    photo = std::move(screen.rgba);
  }
  else
    snapshot::PasteQuads(photo, w, h, snap_vp_, screen, shown);
  const float head[3] = {head_.position.x, head_.position.y, head_.position.z};
  snap_.Open(std::make_unique<markup::Markup>(w, h, std::move(photo), g.files + "/logs/markup", "HiVE WAR"),
             markup::PanelPose::Ahead(head, head_yaw_));
  LOGI("markup open %dx%d (%s, screen %s); game paused", w, h, views::Name(views_.mode()),
       screen.w > 0 ? "captured" : "missing");
}

bool Host::Tick()
{
  XrEventDataBuffer ev{XR_TYPE_EVENT_DATA_BUFFER};
  for (;;)
  {
    XrResult rc = xrPollEvent(instance_, &ev);
    if (rc == XR_EVENT_UNAVAILABLE)
      break;
    Check(rc, "xrPollEvent");
    if (ev.type == XR_TYPE_EVENT_DATA_INSTANCE_LOSS_PENDING)
      return false;
    if (ev.type == XR_TYPE_EVENT_DATA_REFERENCE_SPACE_CHANGE_PENDING)
      reseat_at_ = reinterpret_cast<XrEventDataReferenceSpaceChangePending*>(&ev)->changeTime;
    if (ev.type == XR_TYPE_EVENT_DATA_SESSION_STATE_CHANGED)
    {
      state_ = reinterpret_cast<XrEventDataSessionStateChanged*>(&ev)->state;
      LOGI("session state=%d", int(state_));
      if (state_ == XR_SESSION_STATE_READY)
      {
        XrSessionBeginInfo begin{XR_TYPE_SESSION_BEGIN_INFO};
        begin.primaryViewConfigurationType = XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO;
        XR(xrBeginSession(session_, &begin));
        running_ = true;
      }
      if (state_ == XR_SESSION_STATE_STOPPING && running_)
      {
        XR(xrEndSession(session_));
        running_ = false;
      }
      if (state_ == XR_SESSION_STATE_EXITING || state_ == XR_SESSION_STATE_LOSS_PENDING)
        return false;
    }
    ev = {XR_TYPE_EVENT_DATA_BUFFER};
  }
  if (latch_vr_)
    LatchVrPage();  // always, also outside VR: a picture nobody takes would block the page, and an old one would show later
  if (!running_)
  {
    Publish(false);
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
    return true;
  }
  XrFrameWaitInfo wi{XR_TYPE_FRAME_WAIT_INFO};
  XrFrameState frame{XR_TYPE_FRAME_STATE};
  XR(xrWaitFrame(session_, &wi, &frame));
  XrFrameBeginInfo begin{XR_TYPE_FRAME_BEGIN_INFO};
  XR(xrBeginFrame(session_, &begin));
  const XrTime time = frame.predictedDisplayTime;
  const float dt = last_time_ ? std::clamp(float(time - last_time_) * 1e-9f, 0.f, 0.1f) : 0.f;
  last_time_ = time;
  const double now = Seconds();
  const bool focused = g.resumed && state_ == XR_SESSION_STATE_FOCUSED;

  if (LocatePose(head_space_, time, head_))
    head_yaw_ = xm::Yaw(head_.orientation);
  if (vr_now_ != g.page_vr)
  {
    vr_now_ = g.page_vr;
    LOGI("round in vr: %d", int(vr_now_));
  }
  SendEyes(time, frame.predictedDisplayPeriod);
  TakeScene();
  const questpad::Touch raw = UpdateSnapshot(focused ? ReadTouch() : questpad::Touch{}, time, now, dt);
  std::vector<std::string> asked;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    asked.swap(g.forge_text);
  }
  for (const std::string& text : asked)
  {
    LOGI("[forge] %s", text.c_str());
    forge_.Command(text, now);
  }
  const questpad::Touch touch = forge_.Filter(raw, now);
  trigger_ = touch.r_trigger > 0.5f || touch.l_trigger > 0.5f;
  pad_.Update(touch, now);
  UpdateView(raw, time, now, dt, focused);
  Publish(focused);
  Follow(dt);
  UpdateLaunch();
  UpdatePassthrough();
  StepFireworks(dt);
  if (views_.mode() != views::Mode::Flat)
  {
    const bool table = views_.mode() == views::Mode::Tabletop;
    effects_.Update(dt, table ? cam_.x + frame_.view_w / 2 : player_x_, table ? cam_.y + frame_.view_h / 2 : player_y_);
  }

  std::vector<const XrCompositionLayerBaseHeader*> layers;
  XrCompositionLayerProjection projection{XR_TYPE_COMPOSITION_LAYER_PROJECTION};
  XrCompositionLayerProjectionView eye_views[2];
  XrCompositionLayerPassthroughFB room{XR_TYPE_COMPOSITION_LAYER_PASSTHROUGH_FB};
  if (frame.shouldRender && passthrough_on_)
  {
    room.layerHandle = passthrough_layer_;
    room.flags = XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT;
    layers.push_back(reinterpret_cast<XrCompositionLayerBaseHeader*>(&room));  // first: under everything
  }
  XrCompositionLayerQuad screen{XR_TYPE_COMPOSITION_LAYER_QUAD};
  if (frame.shouldRender)
  {
    // During a round the 3D views stand alone; the whole game screen comes back between rounds.
    const bool in_round = vr_now_ || (views_.mode() != views::Mode::Flat && frame_.valid && frame_.state == kStatePlay);
    const Crop all{0, 0, kScreenPixelsW, kScreenPixelsH};
    const views::QuadPlacement at = views_.Screen(head_.position, frame_.view_w, frame_.view_h);
    const bool screen_under = !in_round && show_.Busy();  // fireworks fly in front of the screen
    XrViewLocateInfo li{XR_TYPE_VIEW_LOCATE_INFO};
    li.viewConfigurationType = XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO;
    li.displayTime = time;
    li.space = local_;
    XrViewState vs{XR_TYPE_VIEW_STATE};
    XrView views[2] = {{XR_TYPE_VIEW}, {XR_TYPE_VIEW}};
    uint32_t count = 0;
    XR(xrLocateViews(session_, &li, &vs, 2, &count, views));
    const XrViewStateFlags need = XR_VIEW_STATE_POSITION_VALID_BIT | XR_VIEW_STATE_ORIENTATION_VALID_BIT;
    if (count == 2 && (vs.viewStateFlags & need) == need)
    {
      if (screen_under)
        layers.push_back(ScreenQuad(screen, all, at));
      RenderEyes(views, eye_views, screen_under ? &at : nullptr);
      projection.space = local_;
      projection.viewCount = 2;
      projection.views = eye_views;
      if (passthrough_on_ || screen_under)  // the eyes' clear alpha 0 shows the room or the screen; blending onto it leaves premultiplied colour
        projection.layerFlags = XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT;
      layers.push_back(reinterpret_cast<XrCompositionLayerBaseHeader*>(&projection));
    }
    else if (screen_under)
      layers.push_back(ScreenQuad(screen, all, at));
    std::vector<snapshot::ShownQuad> shown;  // the same screen layer, for the snapshot photo
    if (!in_round)
    {
      if (!screen_under)
        layers.push_back(ScreenQuad(screen, all, at));
      shown.push_back({{all.x, all.y, all.w, all.h}, at.pose, at.width});
    }
    if (snap_pending_ && !snap_eye_.empty())
      OpenSnapshot(shown);
    if (auto* panel = menu_.Frame(pad_, time))
      layers.push_back(panel);
    if (auto* panel = snap_.Layer())
      layers.push_back(panel);
  }
  XrFrameEndInfo end{XR_TYPE_FRAME_END_INFO};
  end.displayTime = time;
  end.environmentBlendMode = XR_ENVIRONMENT_BLEND_MODE_OPAQUE;
  end.layerCount = uint32_t(layers.size());
  end.layers = layers.data();
  XR(xrEndFrame(session_, &end));
  ++stats_frames_;
  if (now - stats_at_ >= 10)
  {
    LOGI("[fps] XR=%.1f focused=%d menu=%d view=%s world=%d sprites=%zu", stats_frames_ / (now - stats_at_),
         int(focused), int(pad_.MenuOpen()), views::Name(views_.mode()), int(scene_.HasWorld()),
         frame_.standees.size());
    stats_at_ = now;
    stats_frames_ = 0;
  }
  return true;
}

void Host::Run()
{
  g.vm->AttachCurrentThread(&env_, nullptr);
  try
  {
    InitXr(env_);
    stats_at_ = Seconds();
    while (!g.quit && Tick())
    {
    }
  }
  catch (const std::exception& e)
  {
    LOGE("fatal: %s", e.what());
  }
  if (session_ != XR_NULL_HANDLE)
    xrDestroySession(session_);
  if (instance_ != XR_NULL_HANDLE)
    xrDestroyInstance(instance_);
  // Leaving the XR loop ends the app (the VR shell has nothing else to show).
  jclass cls = env_->GetObjectClass(g.activity);
  env_->CallVoidMethod(g.activity, env_->GetMethodID(cls, "onXrFinished", "()V"));
  env_->DeleteLocalRef(cls);
  g.vm->DetachCurrentThread();
}

std::thread g_thread;

void Store(JNIEnv* env, jstring text, std::string& into, uint64_t& seq)
{
  const char* s = env->GetStringUTFChars(text, nullptr);
  if (!s)
    return;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    into = s;
    ++seq;
  }
  env->ReleaseStringUTFChars(text, s);
}
}  // namespace

extern "C" {
JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeStart(JNIEnv* env, jobject activity, jstring files)
{
  if (g_thread.joinable())
    return;
  env->GetJavaVM(&g.vm);
  g.activity = env->NewGlobalRef(activity);
  const char* f = env->GetStringUTFChars(files, nullptr);
  g.files = f;
  env->ReleaseStringUTFChars(files, f);
  g_thread = std::thread([] {
    Host host;
    host.Run();
    g.page_vr = false;
  });
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeSetResumed(JNIEnv*, jobject, jboolean resumed)
{
  g.resumed = resumed;
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeSetVr(JNIEnv*, jclass, jboolean on)
{
  g.page_vr = on;
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeStop(JNIEnv*, jobject)
{
  g.quit = true;
  if (g_thread.joinable())
    g_thread.join();
}

JNIEXPORT jstring JNICALL Java_com_eric_hivewar_vr_MainActivity_nativePad(JNIEnv* env, jclass)
{
  std::lock_guard<std::mutex> lock(g.lock);
  g.eyes_taken = g.pad_eyes;
  return env->NewStringUTF(g.pad_json.c_str());
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeWorld(JNIEnv* env, jclass, jstring text)
{
  Store(env, text, g.world_text, g.world_seq);
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeScene(JNIEnv* env, jclass, jstring text)
{
  Store(env, text, g.frame_text, g.frame_seq);
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeFireworks(JNIEnv* env, jclass, jstring line)
{
  constexpr size_t kMaxWaiting = 64;
  const char* s = env->GetStringUTFChars(line, nullptr);
  if (!s)
    return;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    if (g.rockets.size() < kMaxWaiting)
      g.rockets.push_back(s);
  }
  env->ReleaseStringUTFChars(line, s);
}

JNIEXPORT void JNICALL Java_com_eric_hivewar_vr_MainActivity_nativeForge(JNIEnv* env, jclass, jstring text)
{
  const char* s = env->GetStringUTFChars(text, nullptr);
  if (!s)
    return;
  {
    std::lock_guard<std::mutex> lock(g.lock);
    g.forge_text.push_back(s);
  }
  env->ReleaseStringUTFChars(text, s);
}
}
