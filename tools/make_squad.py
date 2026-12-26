"""HiVE WAR's soldier for the city: a skinned body plus a rifle, running with the rifle at the shoulder, in the crowd format
of bake_crowd.py.

    blender -b --factory-startup --python tools/make_squad.py -- <rigged body.glb> <rifle.glb> <run motion.glb> <out dir>
        [triangles] [body turn, degrees] [rifle turn, degrees]

The body must stand with its arms out; its bones may have any names (they are recognised by where they are). The legs copy the
run motion, the arms reach for the rifle. Writes soldier.bin and soldier.jpg (body on the left half, rifle on the right).
"""
import json
import math
import os
import struct
import sys

import bpy
import numpy as np
from mathutils import Matrix, Vector

sys.argv, ARGS = sys.argv[:sys.argv.index("--")], sys.argv[sys.argv.index("--") + 1:]
FRAMES, SKIN = 16, 1024
GUN_LONG = 0.50                                        # rifle length, in body heights
UP, AHEAD = Vector((0, 0, 1)), Vector((0, -1, 0))


def bring(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    for o in [o for o in new if o.name.startswith("Icosphere")]:
        new.remove(o)
        bpy.data.objects.remove(o)
    return new


def bake_in(objects, turn):
    """Turn a model about the vertical and freeze the turn into its data."""
    spin = Matrix.Rotation(math.radians(turn), 4, "Z")
    for o in objects:
        if o.parent is None:
            o.matrix_world = spin @ o.matrix_world
    bpy.context.view_layer.update()


class Body:
    """Names the limbs of an unknown skeleton from where its joints are."""
    def __init__(self, rig):
        self.rig, m = rig, rig.matrix_world
        bones = rig.data.bones
        self.at = {b.name: m @ b.head_local for b in bones}
        ends = {b.name: m @ b.tail_local for b in bones}
        root = max((b for b in bones if not b.parent), key=lambda b: len(b.children_recursive))
        leaves = [b for b in root.children_recursive if not b.children]
        path = lambda leaf: [b.name for b in reversed([leaf, *leaf.parent_recursive])]
        low, high = min(v.z for v in ends.values()), max(v.z for v in ends.values())
        self.tall = high - low
        self.spine = path(max(leaves, key=lambda b: ends[b.name].z))
        limbs = [[n for n in path(b) if n not in self.spine] for b in leaves]
        self.legs, self.arms = {}, {}
        for s in (-1, 1):
            legs = [p for p in limbs if p and self.at[p[-1]].z < low + 0.15 * self.tall and self.at[p[0]].x * s > 0]
            arms = [p for p in limbs if p and self.at[p[-1]].z > low + 0.4 * self.tall and self.at[p[-1]].x * s > 0.12 * self.tall]
            self.legs[s], self.arms[s] = max(legs, key=len), max(arms, key=lambda p: abs(self.at[p[-1]].x))
        self.root = root.name

    def joint(self, name):
        return self.rig.matrix_world @ self.rig.pose.bones[name].head

    def turn(self, name, q):
        """Rotate a bone in world space about its own joint."""
        pb, m = self.rig.pose.bones[name], self.rig.matrix_world
        at = self.joint(name)
        pb.matrix = m.inverted() @ Matrix.Translation(at) @ q.to_matrix().to_4x4() @ Matrix.Translation(-at) @ m @ pb.matrix
        bpy.context.view_layer.update()

    def aim(self, name, end, want):
        have = self.joint(end) - self.joint(name)
        if have.length > 1e-6:
            self.turn(name, have.rotation_difference(want))


def split_arm(body, s):
    """Shoulder, elbow and wrist: the elbow is the joint nearest halfway along the arm."""
    arm = body.arms[s]
    reach = abs(body.at[arm[-1]].x - body.at[arm[0]].x)
    names = [n for n in arm if abs(body.at[n].x) > 0.07 * body.tall] or arm
    if len(arm) >= 4:
        return arm[1], arm[2], arm[3]
    print("SHORT ARM", s, names, round(reach, 3))
    return arm[0], arm[1], arm[-1]


def reach(body, s, target, elbow_way):
    shoulder, elbow, wrist = split_arm(body, s)
    a, up, low = body.joint(shoulder), (body.joint(elbow) - body.joint(shoulder)).length, (body.joint(wrist) - body.joint(elbow)).length
    way = target - a
    far = min(way.length, (up + low) * 0.995)
    way.normalize()
    k = (up * up + far * far - low * low) / (2 * far)
    out = (elbow_way - way * elbow_way.dot(way)).normalized()
    bend = a + way * k + out * math.sqrt(max(0.0, up * up - k * k))
    body.aim(shoulder, elbow, bend - a)
    body.aim(elbow, wrist, a + way * far - body.joint(elbow))


def motion(path):
    """Leg bone directions and hip height for FRAMES moments of the run, and its length in seconds."""
    new = bring(path)
    rig = next(o for o in new if o.type == "ARMATURE")
    first, last = rig.animation_data.action.frame_range
    at = lambda n: rig.matrix_world @ rig.pose.bones[n].head
    leg = lambda s: [f"{n}_{s}" for n in ("thigh", "calf", "foot", "ball")]
    out = []
    for i in range(FRAMES):
        f = first + (last - first) * i / FRAMES
        bpy.context.scene.frame_set(int(f), subframe=f - int(f))
        # +x is the body's left in both rigs when it faces -y
        out.append(({s: [at(b) - at(a) for a, b in zip(leg(c), leg(c)[1:])] for s, c in ((1, "l"), (-1, "r"))}, at("pelvis").copy()))
    size = sum(v.length for v in out[0][0][1][:2])
    seconds = (last - first) / bpy.context.scene.render.fps
    for o in new:
        bpy.data.objects.remove(o)
    return out, size, seconds


def thinned(mesh, triangles):
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = mesh
    mesh.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=1e-5)
    bpy.ops.object.mode_set(mode="OBJECT")
    m = mesh.modifiers.new("thin", "DECIMATE")
    m.ratio, m.use_collapse_triangulate = min(1.0, triangles / len(mesh.data.polygons)), True
    while mesh.modifiers[0] != m:
        bpy.ops.object.modifier_move_up(modifier="thin")
    bpy.ops.object.modifier_apply(modifier="thin")
    mesh.data.polygons.foreach_set("use_smooth", [True] * len(mesh.data.polygons))


def corners(mesh, half):
    uv, seen, order, index = mesh.data.uv_layers.active.data, {}, [], []
    for poly in mesh.data.polygons:
        for li in poly.loop_indices:
            u, v = uv[li].uv
            key = (mesh.data.loops[li].vertex_index, round((u + half) / 2, 4), round(1 - v, 4))
            if key not in seen:
                seen[key] = len(order)
                order.append(key)
            index.append(seen[key])
    return order, index


def shown(mesh):
    m = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
    n, world = len(m.data.vertices), np.array(m.matrix_world)
    co, no = np.empty(n * 3, np.float32), np.empty(n * 3, np.float32)
    m.data.vertices.foreach_get("co", co)
    m.data.vertices.foreach_get("normal", no)
    co = co.reshape(-1, 3) @ world[:3, :3].T + world[:3, 3]
    no = no.reshape(-1, 3) @ np.linalg.inv(world[:3, :3])
    no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-6)
    turn = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)
    return turn(co), turn(no)


def picture(mesh):
    links = [n.image for n in mesh.data.materials[0].node_tree.nodes if n.type == "TEX_IMAGE" and n.image]
    skin = max(links, key=lambda i: i.size[0] * (2 if i.colorspace_settings.name == "sRGB" else 1)).copy()
    skin.scale(SKIN, SKIN)
    return np.array(skin.pixels, np.float32).reshape(SKIN, SKIN, 4)


def set_frame(body, rest, step, size, gun, gun_rest):
    for pb in body.rig.pose.bones:
        pb.rotation_mode = "QUATERNION"
        pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    legs, hips = step
    spine = body.spine
    chest = spine[min(len(spine) - 1, max(1, len(spine) // 2))]
    body.turn(body.root, Matrix.Rotation(math.radians(7), 3, "X").to_quaternion())            # leaning into the run
    body.turn(chest, Matrix.Rotation(math.radians(5), 3, "X").to_quaternion())
    for s, parts in legs.items():
        chain = body.legs[s][-4:] if len(body.legs[s]) >= 4 else body.legs[s]
        for a, b, way in zip(chain, chain[1:], parts):
            body.aim(a, b, way)
    # The rifle rides on the chest: butt in the right shoulder, muzzle ahead and a touch down.
    tall, neck = body.tall, body.joint(spine[-2] if len(spine) > 2 else spine[-1])
    butt = Vector((-0.095 * tall, neck.y - 0.05 * tall, neck.z - 0.065 * tall))
    way = Matrix.Translation(butt) @ Matrix.Rotation(math.radians(-3), 4, "X")
    gun.matrix_world = way @ gun_rest
    hand = lambda along, drop: way @ Vector((0, -along * GUN_LONG * tall, -drop * tall))
    reach(body, -1, hand(0.34, 0.045), Vector((-0.7, 0.1, -1)))
    reach(body, 1, hand(0.66, 0.02), Vector((0.45, 0, -1)))
    head = spine[-1]
    body.turn(head, Matrix.Rotation(math.radians(-9), 3, "X").to_quaternion())                 # eyes up


def main():
    body_glb, gun_glb, run_glb, out, *rest = ARGS
    triangles, turn, gun_turn = (int(v) for v in (rest + ["1500", "0", "0"][len(rest):]))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    steps, size, seconds = motion(run_glb)
    new = bring(body_glb)
    bake_in(new, turn)
    rig, mesh = (next(o for o in new if o.type == t) for t in ("ARMATURE", "MESH"))
    rig.animation_data_clear()
    thinned(mesh, triangles)
    body = Body(rig)
    print("LIMBS", json.dumps({"spine": body.spine, "legs": body.legs, "arms": body.arms}))
    new = bring(gun_glb)
    bake_in(new, gun_turn)
    gun = next(o for o in new if o.type == "MESH")
    thinned(gun, 260)
    gun.parent = None
    pts = [gun.matrix_world @ v.co for v in gun.data.vertices]
    lo, hi = (Vector([f(p[i] for p in pts) for i in range(3)]) for f in (min, max))
    k = GUN_LONG * body.tall / (hi.y - lo.y)
    gun_rest = Matrix.Scale(k, 4) @ Matrix.Translation(-Vector(((lo.x + hi.x) / 2, hi.y, lo.z + (hi.z - lo.z) * 0.62))) @ gun.matrix_world
    rest_co, _ = shown(mesh)
    floor, tall = rest_co[:, 1].min(), np.ptp(rest_co[:, 1])
    parts = [(mesh, *corners(mesh, 0)), (gun, *corners(gun, 1))]
    index, start = [], 0
    for _, order, ix in parts:
        index += [i + start for i in ix]
        start += len(order)
    frames = []
    for step in steps:
        set_frame(body, None, step, size, gun, gun_rest)
        bpy.context.view_layer.update()
        both = [(m, [k[0] for k in order]) for m, order, _ in parts]
        co, no = (np.concatenate([shown(m)[i][pick] for m, pick in both]) for i in (0, 1))
        foot = co[:, 1].min()
        # One foot is on the ground except in the short flight between strides.
        co[:, 1] -= foot - tall * 0.0
        frames.append((co / tall, no))
    every = np.concatenate([f[0] for f in frames])
    lo, hi = every.min(0), every.max(0)
    header = json.dumps({"verts": start, "tris": len(index) // 3, "clips": {"walk": [0, FRAMES, round(seconds, 3)]},
                         "box": [lo.round(5).tolist(), hi.round(5).tolist()]}).encode()
    header += b" " * (-len(header) % 4)
    data = np.array(index, np.uint16).tobytes()
    data += b"\0" * (-len(data) % 4)
    data += np.array([k[1:] for _, order, _ in parts for k in order], np.float32).tobytes()
    for co, no in frames:
        p, q = np.zeros((start, 4), np.uint16), np.zeros((start, 4), np.int8)
        p[:, :3] = np.round((co - lo) / (hi - lo) * 65535)
        q[:, :3] = np.round(no * 127)
        data += p.tobytes() + q.tobytes()
    with open(os.path.join(out, "soldier.bin"), "wb") as f:
        f.write(struct.pack("<I", len(header)) + header + data)
    skin = bpy.data.images.new("skin", SKIN * 2, SKIN)
    skin.pixels = np.concatenate([picture(mesh), picture(gun)], 1).ravel()
    s = bpy.context.scene
    s.render.image_settings.file_format, s.render.image_settings.quality = "JPEG", 90
    s.view_settings.view_transform = "Standard"
    skin.save_render(os.path.join(out, "soldier.jpg"), scene=s)
    print("BAKED soldier", start, "verts", len(index) // 3, "tris", seconds, "s")


main()
