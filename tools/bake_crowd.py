"""Turn a rigged creature into a small crowd model: few triangles, its motion baked in, for drawing hundreds at once.

    blender -b --factory-startup --python tools/bake_crowd.py -- <rigged.glb> <out dir> <name> [triangles] [skin pixels]

Writes <name>.jpg (512 px skin unless told otherwise) and <name>.bin:
  uint32 header length, JSON header {verts, tris, clips: {name: [first frame, frames, seconds]}, box: [lo, hi]},
  padded to 4 bytes, then uint16 indices (padded), float32 uvs, and per frame per vertex
  4 x uint16 position (0..65535 inside the box, w unused) then 4 x int8 normal. y is up, the creature faces +z, feet at 0,
  and it is 1 unit tall standing still. A model without a skeleton (a street prop) gets one frame, called "still",
and keeps the shading of the full model, so its round shapes stay round with few triangles.
"""
import json
import struct
import sys

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

CLIPS = (("walk", 16), ("attack", 12), ("die", 14))
SKIN = 512


def shading(mesh):
    """Looks up the smooth normal of the full model nearest to a point, before it is thinned."""
    data = mesh.data
    data.calc_loop_triangles()
    co, no = [v.co.copy() for v in data.vertices], [v.normal.copy() for v in data.vertices]
    tris = [tuple(t.vertices) for t in data.loop_triangles]
    tree = BVHTree.FromPolygons(co, tris)

    def at(point, normal):
        spot, _, i, _ = tree.find_nearest(point)
        a, b, c = tris[i]
        near = [1 / max((co[k] - spot).length, 1e-6) for k in (a, b, c)]
        got = no[a] * near[0] + no[b] * near[1] + no[c] * near[2]
        return got.normalized() if got.dot(normal) > 0 else normal       # the far side of a thin sheet does not count
    return at


def load(path, triangles):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)
    for o in [o for o in bpy.data.objects if o.name.startswith("Icosphere")]:
        bpy.data.objects.remove(o)
    rig = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    mesh = next(o for o in bpy.data.objects if o.type == "MESH")
    for track in list(rig.animation_data.nla_tracks) if rig else []:
        rig.animation_data.nla_tracks.remove(track)
    bpy.context.view_layer.objects.active = mesh
    mesh.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=1e-5)          # glTF splits vertices at seams; weld so thinning stays closed
    bpy.ops.object.mode_set(mode="OBJECT")
    full = None if rig else shading(mesh)
    thin = mesh.modifiers.new("thin", "DECIMATE")
    thin.ratio = min(1.0, triangles / len(mesh.data.polygons))
    thin.use_collapse_triangulate = True
    while mesh.modifiers[0] != thin:
        bpy.ops.object.modifier_move_up(modifier="thin")
    bpy.ops.object.modifier_apply(modifier="thin")
    mesh.data.polygons.foreach_set("use_smooth", [True] * len(mesh.data.polygons))
    if full:
        smooth = [full(v.co, v.normal) for v in mesh.data.vertices]
        return rig, mesh, np.array(smooth, np.float32)
    return rig, mesh, None


def corners(mesh):
    """One output vertex per (vertex, uv) pair, and the triangle list over them."""
    uv, seen, order, index = mesh.data.uv_layers.active.data, {}, [], []
    for poly in mesh.data.polygons:
        assert len(poly.loop_indices) == 3
        for li in poly.loop_indices:
            key = (mesh.data.loops[li].vertex_index, round(uv[li].uv[0], 4), round(uv[li].uv[1], 4))
            if key not in seen:
                seen[key] = len(order)
                order.append(key)
            index.append(seen[key])
    return order, index


def pose(mesh, shade=None):
    """Every vertex and normal as posed now, turned so y is up and the creature faces +z."""
    shown = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m, n = shown.data, len(shown.data.vertices)
    co, no = np.empty(n * 3, np.float32), np.empty(n * 3, np.float32)
    m.vertices.foreach_get("co", co)
    m.vertices.foreach_get("normal", no)
    if shade is not None:
        no = shade
    world = np.array(shown.matrix_world)
    co = co.reshape(-1, 3) @ world[:3, :3].T + world[:3, 3]
    no = no.reshape(-1, 3) @ np.linalg.inv(world[:3, :3])
    no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-6)
    turn = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)
    return turn(co), turn(no)


def main():
    source, out, name, *rest = sys.argv[sys.argv.index("--") + 1:]
    rig, mesh, shade = load(source, int(rest[0]) if rest else 1500)
    order, index = corners(mesh)
    pick = np.array([k[0] for k in order])
    scene, fps = bpy.context.scene, bpy.context.scene.render.fps
    if rig:
        rig.data.pose_position = "REST"
        bpy.context.view_layer.update()
    rest_co, rest_no = pose(mesh, shade)
    floor, tall = rest_co[:, 1].min(), np.ptp(rest_co[:, 1])
    frames, clips = [], {}
    if rig:
        rig.data.pose_position = "POSE"
    else:
        rest_co[:, 1] -= floor
        frames, clips = [(rest_co[pick] / tall, rest_no[pick])], {"still": [0, 1, 1.0]}
    for clip, count in CLIPS if rig else ():
        action = bpy.data.actions[clip]
        first, last = action.frame_range
        rig.animation_data.action = action
        if action.slots:
            rig.animation_data.action_slot = action.slots[0]
        clips[clip] = [len(frames), count, round((last - first) / fps, 3)]
        for i in range(count):
            f = first + (last - first) * i / (count if clip == "walk" else count - 1)   # the walk loops
            scene.frame_set(int(f), subframe=f - int(f))
            co, no = pose(mesh)
            co[:, 1] -= floor
            frames.append((co[pick] / tall, no[pick]))
    every = np.concatenate([f[0] for f in frames])
    lo, hi = every.min(0), every.max(0)
    header = json.dumps({"verts": len(order), "tris": len(index) // 3, "clips": clips,
                         "box": [lo.round(5).tolist(), hi.round(5).tolist()]}).encode()
    header += b" " * (-len(header) % 4)
    body = np.array(index, np.uint16).tobytes()
    body += b"\0" * (-len(body) % 4)
    body += np.array([(u, 1 - v) for _, u, v in order], np.float32).tobytes()
    for co, no in frames:
        p = np.zeros((len(order), 4), np.uint16)
        p[:, :3] = np.round((co - lo) / (hi - lo) * 65535)
        q = np.zeros((len(order), 4), np.int8)
        q[:, :3] = np.round(no * 127)
        body += p.tobytes() + q.tobytes()
    with open(f"{out}/{name}.bin", "wb") as f:
        f.write(struct.pack("<I", len(header)) + header + body)
    skin = max(bpy.data.images, key=lambda i: i.size[0])
    size = int(rest[1]) if len(rest) > 1 else SKIN
    skin.scale(size, size)
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 88
    scene.view_settings.view_transform = "Standard"
    skin.save_render(f"{out}/{name}.jpg", scene=scene)
    print("BAKED", name, len(order), "verts", len(index) // 3, "tris", clips)


main()
