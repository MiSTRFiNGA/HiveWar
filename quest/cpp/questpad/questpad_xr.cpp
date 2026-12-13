// QuestPad menu layer: uploads Mapper::MenuPixels into a GLES-backed OpenXR swapchain. See questpad_xr.h.

#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include <android/log.h>
#include <jni.h>

#define XR_USE_PLATFORM_ANDROID
#define XR_USE_GRAPHICS_API_OPENGL_ES
#include <openxr/openxr.h>
#include <openxr/openxr_platform.h>

#include <algorithm>
#include <cmath>
#include <utility>
#include <vector>

#include "questpad_xr.h"

#define QPLOG(...) __android_log_print(ANDROID_LOG_INFO, "QuestPad", __VA_ARGS__)

namespace questpad
{
namespace
{
constexpr float kPanelDistance = 1.1f;  // metres
constexpr float kPanelWidth = 0.9f;
constexpr float kPanelDrop = 0.12f;     // a little below eye level
}  // namespace

bool MenuLayer::Init(XrSession session, XrSpace base_space, MenuImageHooks hooks)
{
  m_session = session;
  m_base = base_space;
  m_hooks = std::move(hooks);

  XrReferenceSpaceCreateInfo view{XR_TYPE_REFERENCE_SPACE_CREATE_INFO};
  view.referenceSpaceType = XR_REFERENCE_SPACE_TYPE_VIEW;
  view.poseInReferenceSpace.orientation.w = 1.f;
  if (XR_FAILED(xrCreateReferenceSpace(session, &view, &m_view)))
  {
    QPLOG("view space failed");
    return false;
  }

  uint32_t count = 0;
  xrEnumerateSwapchainFormats(session, 0, &count, nullptr);
  std::vector<int64_t> formats(count);
  xrEnumerateSwapchainFormats(session, count, &count, formats.data());
  int64_t format = formats.empty() ? GL_RGBA8 : formats[0];
  for (int64_t f : formats)
    if (f == GL_SRGB8_ALPHA8 || f == GL_RGBA8)
    {
      format = f;
      if (f == GL_SRGB8_ALPHA8)  // menu colours are authored in sRGB
        break;
    }

  if (m_hooks.upload)
    format = m_hooks.format;

  XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
  info.usageFlags = XR_SWAPCHAIN_USAGE_SAMPLED_BIT | XR_SWAPCHAIN_USAGE_TRANSFER_DST_BIT | m_hooks.extra_usage;
  info.format = format;
  info.sampleCount = 1;
  info.width = Mapper::kMenuWidth;
  info.height = Mapper::kMenuHeight;
  info.faceCount = 1;
  info.arraySize = 1;
  info.mipCount = 1;
  if (XR_FAILED(xrCreateSwapchain(session, &info, &m_swapchain)))
  {
    QPLOG("menu swapchain failed");
    return false;
  }
  if (m_hooks.upload)
  {
    const bool ok = !m_hooks.enumerate || m_hooks.enumerate(m_swapchain);
    QPLOG("menu layer %s (format 0x%llx, port-supplied images)", ok ? "ready" : "image setup failed",
          (unsigned long long)format);
    if (!ok)
    {
      xrDestroySwapchain(m_swapchain);
      m_swapchain = XR_NULL_HANDLE;
    }
    return ok;
  }
  XrSwapchainImageOpenGLESKHR images[4];
  for (auto& image : images)
    image = {XR_TYPE_SWAPCHAIN_IMAGE_OPENGL_ES_KHR};
  xrEnumerateSwapchainImages(m_swapchain, 4, &m_image_count,
                             reinterpret_cast<XrSwapchainImageBaseHeader*>(images));
  for (uint32_t i = 0; i < m_image_count && i < 4; ++i)
    m_images[i] = images[i].image;
  QPLOG("menu layer ready (format 0x%llx, %u images)", (unsigned long long)format, m_image_count);
  return true;
}

bool MenuLayer::PlaceInFrontOfHead(XrTime display_time)
{
  XrSpaceLocation head{XR_TYPE_SPACE_LOCATION};
  if (XR_FAILED(xrLocateSpace(m_view, m_base, display_time, &head)) ||
      !(head.locationFlags & XR_SPACE_LOCATION_POSITION_VALID_BIT))
    return false;
  // Yaw only: the panel stands upright whatever the head's pitch/roll.
  const XrQuaternionf q = head.pose.orientation;
  const float fx = -2.f * (q.x * q.z + q.w * q.y);  // head forward (-Z) projected onto the floor
  const float fz = -(1.f - 2.f * (q.x * q.x + q.y * q.y));
  const float yaw = std::atan2(-fx, -fz);
  m_pose.orientation = {0.f, std::sin(yaw / 2), 0.f, std::cos(yaw / 2)};
  const float len = std::sqrt(fx * fx + fz * fz);
  const float nx = len > 1e-3f ? fx / len : 0.f;
  const float nz = len > 1e-3f ? fz / len : -1.f;
  m_pose.position = {head.pose.position.x + nx * kPanelDistance, head.pose.position.y - kPanelDrop,
                     head.pose.position.z + nz * kPanelDistance};
  return true;
}

const XrCompositionLayerBaseHeader* MenuLayer::Frame(Mapper& mapper, XrTime display_time)
{
  const bool open = mapper.PanelVisible();  // the menu, or the start-up hint
  if (open && !m_was_open && !PlaceInFrontOfHead(display_time))
    m_pose = {{0, 0, 0, 1}, {0, 0, -kPanelDistance}};
  m_was_open = open;
  if (!m_swapchain)
    return nullptr;

  if (mapper.TakeMenuDirty() || (open && !m_has_content))
  {
    uint32_t index = 0;
    XrSwapchainImageAcquireInfo acquire{XR_TYPE_SWAPCHAIN_IMAGE_ACQUIRE_INFO};
    XrSwapchainImageWaitInfo wait{XR_TYPE_SWAPCHAIN_IMAGE_WAIT_INFO};
    wait.timeout = XR_INFINITE_DURATION;
    if (XR_SUCCEEDED(xrAcquireSwapchainImage(m_swapchain, &acquire, &index)) &&
        XR_SUCCEEDED(xrWaitSwapchainImage(m_swapchain, &wait)))
    {
      if (m_hooks.upload)
        m_hooks.upload(index, mapper.MenuPixels());
      else
        UploadGles(index, mapper.MenuPixels());
      XrSwapchainImageReleaseInfo release{XR_TYPE_SWAPCHAIN_IMAGE_RELEASE_INFO};
      xrReleaseSwapchainImage(m_swapchain, &release);
      m_has_content = true;
    }
  }
  if (!open || !m_has_content)
    return nullptr;
  return Quad();
}

void MenuLayer::UploadGles(uint32_t index, const uint32_t* pixels)
{
  // Ports may share the game's GL context (Pikmin): leave every piece of state we touch as we found it.
  GLint prev_texture = 0, prev_unpack_buffer = 0, prev_alignment = 4, prev_row_length = 0;
  glGetIntegerv(GL_TEXTURE_BINDING_2D, &prev_texture);
  glGetIntegerv(GL_PIXEL_UNPACK_BUFFER_BINDING, &prev_unpack_buffer);
  glGetIntegerv(GL_UNPACK_ALIGNMENT, &prev_alignment);
  glGetIntegerv(GL_UNPACK_ROW_LENGTH, &prev_row_length);
  glBindBuffer(GL_PIXEL_UNPACK_BUFFER, 0);
  glBindTexture(GL_TEXTURE_2D, m_images[index]);
  glPixelStorei(GL_UNPACK_ALIGNMENT, 4);
  glPixelStorei(GL_UNPACK_ROW_LENGTH, 0);
  // GL images are shown bottom row first; MenuPixels is top row first, so upload the rows reversed.
  static std::vector<uint32_t> flipped(Mapper::kMenuWidth * Mapper::kMenuHeight);
  for (int y = 0; y < Mapper::kMenuHeight; ++y)
    std::copy_n(pixels + y * Mapper::kMenuWidth, Mapper::kMenuWidth,
                flipped.begin() + (Mapper::kMenuHeight - 1 - y) * Mapper::kMenuWidth);
  glTexSubImage2D(GL_TEXTURE_2D, 0, 0, 0, Mapper::kMenuWidth, Mapper::kMenuHeight, GL_RGBA,
                  GL_UNSIGNED_BYTE, flipped.data());
  glBindTexture(GL_TEXTURE_2D, (GLuint)prev_texture);
  glBindBuffer(GL_PIXEL_UNPACK_BUFFER, (GLuint)prev_unpack_buffer);
  glPixelStorei(GL_UNPACK_ALIGNMENT, prev_alignment);
  glPixelStorei(GL_UNPACK_ROW_LENGTH, prev_row_length);
}

const XrCompositionLayerBaseHeader* MenuLayer::Quad()
{
  m_quad = {XR_TYPE_COMPOSITION_LAYER_QUAD};
  m_quad.layerFlags = XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT;
  m_quad.space = m_base;
  m_quad.eyeVisibility = XR_EYE_VISIBILITY_BOTH;
  m_quad.subImage.swapchain = m_swapchain;
  m_quad.subImage.imageRect = {{0, 0}, {Mapper::kMenuWidth, Mapper::kMenuHeight}};
  m_quad.pose = m_pose;
  m_quad.size = {kPanelWidth, kPanelWidth * Mapper::kMenuHeight / (float)Mapper::kMenuWidth};
  return reinterpret_cast<const XrCompositionLayerBaseHeader*>(&m_quad);
}
}  // namespace questpad
