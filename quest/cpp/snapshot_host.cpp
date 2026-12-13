// Headset side of snapshot markup. See snapshot_host.h.

#include "snapshot_host.h"

#include <android/log.h>

#include <algorithm>
#include <cmath>
#include <utility>

#define SNAPLOG(...) __android_log_print(ANDROID_LOG_INFO, "CulDeSacVR", __VA_ARGS__)

namespace snapshot
{
namespace
{
constexpr double kChordSeconds = 0.6;  // both sticks released within this = snapshot (1.5 s hold = QuestPad menu)

// World point -> photo pixel (top-left origin); false behind the eye.
bool Project(const xm::Mat& m, XrVector3f p, int w, int h, float& x, float& y)
{
  const float cx = m[0] * p.x + m[4] * p.y + m[8] * p.z + m[12];
  const float cy = m[1] * p.x + m[5] * p.y + m[9] * p.z + m[13];
  const float cw = m[3] * p.x + m[7] * p.y + m[11] * p.z + m[15];
  if (cw <= 0.01f)
    return false;
  x = (cx / cw * 0.5f + 0.5f) * w;
  y = (0.5f - cy / cw * 0.5f) * h;
  return true;
}

// Square (u, v in 0..1) -> quad p[0..3] = top-left, top-right, bottom-right, bottom-left (Heckbert), inverted.
bool InverseSquareToQuad(const float px[4], const float py[4], double inv[9])
{
  const double dx1 = px[1] - px[2], dx2 = px[3] - px[2], dx3 = px[0] - px[1] + px[2] - px[3];
  const double dy1 = py[1] - py[2], dy2 = py[3] - py[2], dy3 = py[0] - py[1] + py[2] - py[3];
  double g = 0, hh = 0;
  if (std::fabs(dx3) > 1e-9 || std::fabs(dy3) > 1e-9)
  {
    const double den = dx1 * dy2 - dx2 * dy1;
    if (std::fabs(den) < 1e-12)
      return false;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    hh = (dx1 * dy3 - dx3 * dy1) / den;
  }
  const double a = px[1] - px[0] + g * px[1], b = px[3] - px[0] + hh * px[3], c = px[0];
  const double d = py[1] - py[0] + g * py[1], e = py[3] - py[0] + hh * py[3], f = py[0];
  // inverse of [[a b c][d e f][g hh 1]]
  const double A = e - f * hh, B = c * hh - b, C = b * f - c * e;
  const double D = f * g - d, E = a - c * g, F = c * d - a * f;
  const double G = d * hh - e * g, H = b * g - a * hh, I = a * e - b * d;
  const double det = a * A + b * D + c * G;
  if (std::fabs(det) < 1e-12)
    return false;
  const double m[9] = {A, B, C, D, E, F, G, H, I};
  for (int i = 0; i < 9; ++i)
    inv[i] = m[i] / det;
  return true;
}
}  // namespace

bool Chord::Update(bool l_click, bool r_click, bool menu_open, double now)
{
  if (l_click && r_click && !armed_)
  {
    armed_ = true;
    down_at_ = now;
    spoiled_ = menu_open;
  }
  if (!armed_)
    return false;
  if (l_click || r_click)
  {
    if (menu_open || now - down_at_ > kChordSeconds)
      spoiled_ = true;
    return false;
  }
  armed_ = false;
  return !spoiled_ && now - down_at_ <= kChordSeconds;
}

std::vector<uint8_t> ReadFramebuffer(int w, int h)
{
  std::vector<uint8_t> up(size_t(w) * h * 4), out(up.size());
  glPixelStorei(GL_PACK_ALIGNMENT, 4);
  glReadPixels(0, 0, w, h, GL_RGBA, GL_UNSIGNED_BYTE, up.data());
  const size_t row = size_t(w) * 4;
  for (int y = 0; y < h; ++y)  // GL rows are bottom first
    std::copy_n(up.begin() + size_t(h - 1 - y) * row, row, out.begin() + size_t(y) * row);
  for (size_t i = 3; i < out.size(); i += 4)
    out[i] = 255;
  return out;
}

void PasteQuads(std::vector<uint8_t>& photo, int w, int h, const xm::Mat& vp, const Screen& screen,
                const std::vector<ShownQuad>& quads)
{
  if (screen.w <= 0 || screen.h <= 0)
    return;
  for (const ShownQuad& q : quads)
  {
    const float cw = float(q.crop[2]), ch = float(q.crop[3]);
    if (cw <= 0 || ch <= 0)
      continue;
    const float hw = q.width / 2, hh = q.width * ch / cw / 2;
    const xm::Mat model = xm::Mul(xm::Translate(q.pose.position.x, q.pose.position.y, q.pose.position.z),
                                  xm::Rotation(q.pose.orientation));
    const float lx[4] = {-hw, hw, hw, -hw}, ly[4] = {hh, hh, -hh, -hh};  // TL, TR, BR, BL (quad faces +Z)
    float px[4], py[4];
    bool seen = true;
    for (int i = 0; i < 4 && seen; ++i)
      seen = Project(vp, xm::Apply(model, lx[i], ly[i], 0), w, h, px[i], py[i]);
    double inv[9];
    if (!seen || !InverseSquareToQuad(px, py, inv))
      continue;
    const int x0 = std::max(0, int(std::floor(*std::min_element(px, px + 4))));
    const int x1 = std::min(w, int(std::ceil(*std::max_element(px, px + 4))));
    const int y0 = std::max(0, int(std::floor(*std::min_element(py, py + 4))));
    const int y1 = std::min(h, int(std::ceil(*std::max_element(py, py + 4))));
    for (int y = y0; y < y1; ++y)
      for (int x = x0; x < x1; ++x)
      {
        const double X = x + 0.5, Y = y + 0.5;
        const double s = inv[6] * X + inv[7] * Y + inv[8];
        if (std::fabs(s) < 1e-12)
          continue;
        const double u = (inv[0] * X + inv[1] * Y + inv[2]) / s, v = (inv[3] * X + inv[4] * Y + inv[5]) / s;
        if (u < 0 || u >= 1 || v < 0 || v >= 1)
          continue;
        const int sx = std::clamp(q.crop[0] + int(u * cw), 0, screen.w - 1);
        const int sy = std::clamp(q.crop[1] + int(v * ch), 0, screen.h - 1);
        const uint8_t* src = &screen.rgba[(size_t(sy) * screen.w + sx) * 4];
        uint8_t* dst = &photo[(size_t(y) * w + x) * 4];
        dst[0] = src[0], dst[1] = src[1], dst[2] = src[2], dst[3] = 255;
      }
  }
}

bool Panel::Init(XrSession session, XrSpace space)
{
  space_ = space;
  XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
  info.usageFlags = XR_SWAPCHAIN_USAGE_SAMPLED_BIT | XR_SWAPCHAIN_USAGE_TRANSFER_DST_BIT;
  info.format = GL_SRGB8_ALPHA8;  // panel colours are authored in sRGB
  info.sampleCount = 1;
  info.width = markup::kPanelW;
  info.height = markup::kPanelH;
  info.faceCount = info.arraySize = info.mipCount = 1;
  if (XR_FAILED(xrCreateSwapchain(session, &info, &swapchain_)))
  {
    SNAPLOG("markup panel swapchain failed");
    return false;
  }
  uint32_t n = 0;
  xrEnumerateSwapchainImages(swapchain_, 0, &n, nullptr);
  std::vector<XrSwapchainImageOpenGLESKHR> imgs(n, {XR_TYPE_SWAPCHAIN_IMAGE_OPENGL_ES_KHR});
  xrEnumerateSwapchainImages(swapchain_, n, &n, reinterpret_cast<XrSwapchainImageBaseHeader*>(imgs.data()));
  for (const auto& i : imgs)
    images_.push_back(i.image);
  return true;
}

void Panel::Open(std::unique_ptr<markup::Markup> m, const markup::PanelPose& pose)
{
  markup_ = std::move(m);
  pose_ = pose;
}

markup::Action Panel::Update(const XrPosef* aim, const questpad::Touch& t, float dt)
{
  if (!markup_)
    return markup::Action::None;
  markup::Controls c;
  if (aim)
  {
    const xm::Mat r = xm::Rotation(aim->orientation);
    const float o[3] = {aim->position.x, aim->position.y, aim->position.z};
    const float d[3] = {-r[8], -r[9], -r[10]};  // the aim ray points down -Z
    float dist = 0;
    c.has_hit = pose_.Hit(o, d, c.hit[0], c.hit[1], dist);
  }
  c.trigger = t.r_trigger;
  c.left[0] = t.lx, c.left[1] = t.ly;
  c.right[0] = t.rx, c.right[1] = t.ry;
  c.pan_lock = t.l_grip > 0.5f;
  c.undo = t.b;
  return markup_->Update(c, dt);
}

markup::Action Panel::Command(const std::string& cmd)
{
  if (!markup_)
    return markup::Action::None;
  auto at = [](float x, float y, float trigger) {
    markup::Controls c;
    c.has_hit = true;
    c.hit[0] = x, c.hit[1] = y;
    c.trigger = trigger;
    return c;
  };
  auto press = [&](const markup::Rect& r) {
    const float x = r.x + r.w / 2, y = r.y + r.h / 2;
    markup_->Update(at(x, y, 0), 0.016f);
    const markup::Action a = markup_->Update(at(x, y, 1), 0.016f);
    markup_->Update(at(x, y, 0), 0.016f);
    return a;
  };
  if (cmd == "stroke")
  {
    const markup::Rect v = markup::kViewport;
    markup_->Update(at(v.x + v.w * 0.3f, v.y + v.h * 0.3f, 0), 0.016f);
    for (int i = 0; i <= 40; ++i)
      markup_->Update(at(v.x + v.w * (0.3f + 0.4f * i / 40), v.y + v.h * (0.3f + 0.4f * i / 40), 1), 0.016f);
    markup_->Update(at(v.x + v.w * 0.7f, v.y + v.h * 0.7f, 0), 0.016f);
    return markup::Action::None;
  }
  if (cmd == "save")
    return press(markup::kSave);
  if (cmd == "delete")
    return press(markup::kDelete);
  return markup::Action::None;
}

const XrCompositionLayerBaseHeader* Panel::Layer()
{
  if (!markup_ || !swapchain_)
    return nullptr;
  if (markup_->Dirty())
  {
    const std::vector<uint8_t>& px = markup_->PanelRgba();
    uint32_t index = 0;
    XrSwapchainImageAcquireInfo ai{XR_TYPE_SWAPCHAIN_IMAGE_ACQUIRE_INFO};
    XrSwapchainImageWaitInfo wi{XR_TYPE_SWAPCHAIN_IMAGE_WAIT_INFO};
    wi.timeout = XR_INFINITE_DURATION;
    if (XR_SUCCEEDED(xrAcquireSwapchainImage(swapchain_, &ai, &index)) &&
        XR_SUCCEEDED(xrWaitSwapchainImage(swapchain_, &wi)))
    {
      const size_t row = size_t(markup::kPanelW) * 4;
      flipped_.resize(px.size());
      for (int y = 0; y < markup::kPanelH; ++y)  // GL shows the bottom row first
        std::copy_n(px.begin() + size_t(y) * row, row, flipped_.begin() + size_t(markup::kPanelH - 1 - y) * row);
      glBindTexture(GL_TEXTURE_2D, images_[index]);
      glPixelStorei(GL_UNPACK_ALIGNMENT, 4);
      glTexSubImage2D(GL_TEXTURE_2D, 0, 0, 0, markup::kPanelW, markup::kPanelH, GL_RGBA, GL_UNSIGNED_BYTE,
                      flipped_.data());
      glBindTexture(GL_TEXTURE_2D, 0);
      XrSwapchainImageReleaseInfo ri{XR_TYPE_SWAPCHAIN_IMAGE_RELEASE_INFO};
      xrReleaseSwapchainImage(swapchain_, &ri);
    }
  }
  quad_ = {XR_TYPE_COMPOSITION_LAYER_QUAD};
  quad_.space = space_;
  quad_.eyeVisibility = XR_EYE_VISIBILITY_BOTH;
  quad_.subImage.swapchain = swapchain_;
  quad_.subImage.imageRect = {{0, 0}, {markup::kPanelW, markup::kPanelH}};
  float q[4];
  pose_.Quat(q);
  quad_.pose = {{q[0], q[1], q[2], q[3]}, {pose_.pos[0], pose_.pos[1], pose_.pos[2]}};
  quad_.size = {pose_.width, pose_.Height()};
  return reinterpret_cast<const XrCompositionLayerBaseHeader*>(&quad_);
}

Screen CaptureScreen(JNIEnv* env, jobject activity)
{
  Screen out;
  jclass cls = env->GetObjectClass(activity);
  jmethodID m = env->GetStaticMethodID(cls, "captureScreen", "()[I");
  auto arr = m ? static_cast<jintArray>(env->CallStaticObjectMethod(cls, m)) : nullptr;
  env->DeleteLocalRef(cls);
  if (env->ExceptionCheck())
  {
    env->ExceptionDescribe();
    env->ExceptionClear();
    return out;
  }
  if (!arr)
    return out;
  const jsize n = env->GetArrayLength(arr);
  jint* p = env->GetIntArrayElements(arr, nullptr);
  if (n >= 2 && p[0] > 0 && p[1] > 0 && n == 2 + p[0] * p[1])
  {
    out.w = p[0];
    out.h = p[1];
    out.rgba.resize(size_t(out.w) * out.h * 4);
    for (jsize i = 0; i < out.w * out.h; ++i)
    {
      const uint32_t argb = uint32_t(p[2 + i]);
      uint8_t* d = &out.rgba[size_t(i) * 4];
      d[0] = uint8_t(argb >> 16), d[1] = uint8_t(argb >> 8), d[2] = uint8_t(argb), d[3] = 255;
    }
  }
  env->ReleaseIntArrayElements(arr, p, JNI_ABORT);
  env->DeleteLocalRef(arr);
  return out;
}
}  // namespace snapshot
