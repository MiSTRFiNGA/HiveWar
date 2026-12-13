// QuestPad menu as an OpenXR quad layer. GLES ports: call from the thread that owns the OpenXR session and
// has the session's GLES context current. Other graphics APIs pass MenuImageHooks to Init.
//
//   questpad::MenuLayer g_menu;                // once
//   g_menu.Init(session, space);               // after xrCreateReferenceSpace
//   ... each frame, after xrBeginFrame and Mapper::Update:
//   if (auto* layer = g_menu.Frame(mapper, frame_state.predictedDisplayTime)) layers[count++] = layer;
#pragma once

#include <openxr/openxr.h>

#include <functional>

#include "questpad.h"

namespace questpad
{
// Non-GLES sessions (Vulkan): the port names the swapchain format and fills each image itself.
struct MenuImageHooks
{
  int64_t format = 0;
  XrSwapchainUsageFlags extra_usage = 0;
  std::function<bool(XrSwapchain swapchain)> enumerate;  // once, after the swapchain exists
  // Between acquire/wait and release; pixels are RGBA8, Mapper::kMenuWidth x kMenuHeight, top row first.
  std::function<void(uint32_t image_index, const uint32_t* pixels)> upload;
};

class MenuLayer
{
public:
  bool Init(XrSession session, XrSpace base_space, MenuImageHooks hooks = {});
  // nullptr while no panel shows. The panel (menu or start-up hint) appears ~1.1 m in front of the head when it
  // opens and stays there (world-locked) until it closes.
  const XrCompositionLayerBaseHeader* Frame(Mapper& mapper, XrTime display_time);

private:
  bool PlaceInFrontOfHead(XrTime display_time);
  void UploadGles(uint32_t index, const uint32_t* pixels);
  const XrCompositionLayerBaseHeader* Quad();

  XrSession m_session = XR_NULL_HANDLE;
  XrSpace m_base = XR_NULL_HANDLE;
  XrSpace m_view = XR_NULL_HANDLE;
  XrSwapchain m_swapchain = XR_NULL_HANDLE;
  MenuImageHooks m_hooks;
  unsigned m_images[4] = {};
  uint32_t m_image_count = 0;
  bool m_was_open = false;
  bool m_has_content = false;
  XrPosef m_pose{};
  XrCompositionLayerQuad m_quad{XR_TYPE_COMPOSITION_LAYER_QUAD};
};
}  // namespace questpad
