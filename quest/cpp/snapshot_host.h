// The headset side of snapshot markup (snapshot_markup.h holds the portable logic): the both-sticks chord, the
// photo (left eye + the game screen layers pasted where you saw them), and the panel as an OpenXR quad layer.
#pragma once

#include <EGL/egl.h>
#include <GLES3/gl3.h>
#ifndef XR_USE_PLATFORM_ANDROID
#define XR_USE_PLATFORM_ANDROID
#endif
#ifndef XR_USE_GRAPHICS_API_OPENGL_ES
#define XR_USE_GRAPHICS_API_OPENGL_ES
#endif
#include <jni.h>
#include <openxr/openxr.h>
#include <openxr/openxr_platform.h>

#include <cstdint>
#include <memory>
#include <string>
#include <vector>

#include "questpad/questpad.h"
#include "snapshot_markup.h"
#include "xr_math.h"

namespace snapshot
{
// A quick click of both thumbsticks together (released inside kChordSeconds; holding them is the QuestPad menu).
class Chord
{
public:
  bool Update(bool l_click, bool r_click, bool menu_open, double now);

private:
  bool armed_ = false, spoiled_ = false;
  double down_at_ = 0;
};

// The game screen picture (the WebView), top row first.
struct Screen
{
  int w = 0, h = 0;
  std::vector<uint8_t> rgba;
};

// A game-screen layer as the compositor showed it: `crop` of the screen (x, y, w, h; top-left origin) on a quad
// at `pose`, `width` metres wide.
struct ShownQuad
{
  int crop[4];
  XrPosef pose;
  float width;
};

// Reads the bound framebuffer (w x h) as RGBA, top row first.
std::vector<uint8_t> ReadFramebuffer(int w, int h);
// Paints each shown quad of `screen` into `photo` (w x h, top row first) as the eye with `vp` saw it.
void PasteQuads(std::vector<uint8_t>& photo, int w, int h, const xm::Mat& vp, const Screen& screen,
                const std::vector<ShownQuad>& quads);

// The open snapshot: the markup and its quad layer.
class Panel
{
public:
  bool Init(XrSession session, XrSpace space);
  bool IsOpen() const { return markup_ != nullptr; }
  void Open(std::unique_ptr<markup::Markup> m, const markup::PanelPose& pose);
  // One frame of input: the right aim pose (if tracked) and the raw controller state.
  markup::Action Update(const XrPosef* aim, const questpad::Touch& t, float dt);
  const markup::Markup* Current() const { return markup_.get(); }
  // Dev/test commands over adb (files/markup_cmd): "stroke" draws a test line, "save" / "delete" press those
  // buttons. They go through Update() like the controllers do.
  markup::Action Command(const std::string& cmd);
  void Close() { markup_.reset(); }
  // The quad layer (uploads the panel when it changed), or nullptr when closed.
  const XrCompositionLayerBaseHeader* Layer();

private:
  XrSwapchain swapchain_ = XR_NULL_HANDLE;
  std::vector<GLuint> images_;
  XrSpace space_ = XR_NULL_HANDLE;
  std::unique_ptr<markup::Markup> markup_;
  markup::PanelPose pose_;
  XrCompositionLayerQuad quad_{XR_TYPE_COMPOSITION_LAYER_QUAD};
  std::vector<uint8_t> flipped_;
};

// The game screen from Java (MainActivity.captureScreen draws the WebView into a bitmap), or empty.
Screen CaptureScreen(JNIEnv* env, jobject activity);
}  // namespace snapshot
