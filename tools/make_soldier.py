"""HiVE WAR's own squad trooper, built from simple shapes and saved in the crowd format of bake_crowd.py.

    blender -b --factory-startup --python tools/make_soldier.py -- <out dir>

One clip, "walk": running forward with the rifle up. Faces +z, 1 unit tall. The skin is a strip of flat colours.
"""
import json
import math
import struct
import sys

import bpy
import numpy as np
from mathutils import Matrix, Vector

FRAMES = 16
SECONDS = 0.62
COLOURS = {"armour": "3f6f8f", "plate": "6fb1cf", "cloth": "2b3b4c", "skin": "c98f6a", "gun": "23262b", "glow": "7ff4ff", "strap": "8a6a3c", "boot": "1d2024"}
NAMES = list(COLOURS)


def shape(kind, size, at, colour, bevel=0.012, turn=(0, 0, 0), taper=1.0):
    """Vertices (z up, facing -y) and triangles of one bevelled block or ball."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if kind == "ball":
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.5)
    else:
        bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    for v in o.data.vertices:
        if v.co.z < 0:
            v.co.x *= taper
            v.co.y *= taper
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if kind == "box":
        m = o.modifiers.new("b", "BEVEL")
        m.width, m.segments = bevel, 1
    m = o.modifiers.new("t", "TRIANGULATE")
    mesh = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    spin = Matrix.Translation(at) @ Matrix.Rotation(turn[2], 4, "Z") @ Matrix.Rotation(turn[0], 4, "X") @ Matrix.Rotation(turn[1], 4, "Y")
    return [spin @ v.co for v in mesh.vertices], [tuple(p.vertices) for p in mesh.polygons], colour


HIP, KNEE, FOOT = 0.50, 0.27, 0.05
PARTS = {
    "body": [
        shape("box", (0.25, 0.16, 0.13), (0, 0, 0.53), "cloth", 0.03),
        shape("box", (0.33, 0.20, 0.27), (0, 0, 0.70), "armour", 0.04, taper=0.8),
        shape("box", (0.25, 0.05, 0.17), (0, -0.10, 0.72), "plate", 0.02),
        shape("box", (0.24, 0.12, 0.27), (0, 0.15, 0.71), "cloth", 0.03),
        shape("box", (0.16, 0.03, 0.10), (0, 0.215, 0.74), "plate", 0.015),
        shape("box", (0.05, 0.02, 0.05), (0, 0.232, 0.74), "glow", 0.004),
        shape("box", (0.27, 0.18, 0.035), (0, 0, 0.585), "strap", 0.01),
        shape("ball", (0.17, 0.17, 0.13), (-0.205, 0, 0.80), "plate"),
        shape("ball", (0.17, 0.17, 0.13), (0.205, 0, 0.80), "plate"),
        shape("ball", (0.15, 0.16, 0.17), (0, -0.01, 0.895), "skin"),
        shape("ball", (0.215, 0.235, 0.185), (0, 0.005, 0.925), "armour"),
        shape("box", (0.17, 0.05, 0.045), (0, -0.105, 0.905), "glow", 0.01),
        shape("box", (0.045, 0.20, 0.03), (0, 0.01, 1.005), "plate", 0.008),
        # arms holding the rifle across the chest, pointing ahead (-y)
        shape("box", (0.085, 0.085, 0.19), (0.215, -0.04, 0.70), "cloth", 0.02, (-0.5, 0, 0)),
        shape("box", (0.075, 0.20, 0.075), (0.165, -0.17, 0.635), "armour", 0.02, (0.1, 0, 0.5)),
        shape("box", (0.085, 0.085, 0.19), (-0.215, -0.06, 0.70), "cloth", 0.02, (-0.8, 0, 0)),
        shape("box", (0.075, 0.24, 0.075), (-0.12, -0.21, 0.655), "armour", 0.02, (0.1, 0, -0.75)),
        shape("box", (0.055, 0.40, 0.085), (0.075, -0.27, 0.69), "gun", 0.01),
        shape("box", (0.03, 0.22, 0.03), (0.075, -0.55, 0.70), "gun", 0.005),
        shape("box", (0.045, 0.06, 0.12), (0.075, -0.25, 0.61), "gun", 0.008, (0.2, 0, 0)),
        shape("box", (0.03, 0.12, 0.03), (0.075, -0.26, 0.75), "glow", 0.005),
    ],
    "thigh": [shape("box", (0.125, 0.14, 0.27), (0, 0, -0.115), "cloth", 0.025, taper=0.8)],
    "shin": [shape("box", (0.105, 0.115, 0.23), (0, 0, -0.11), "armour", 0.02, taper=0.85),
             shape("box", (0.10, 0.05, 0.08), (0, -0.06, -0.005), "plate", 0.012),
             shape("box", (0.11, 0.21, 0.075), (0, -0.035, -0.225), "boot", 0.015)],
}


def limbs(phase):
    """(part, transform) for every moving piece at one moment of the run (phase 0..1)."""
    swing = 2 * math.pi * phase
    bob = 0.022 * abs(math.sin(swing))
    lift = Matrix.Translation((0, 0, bob))
    out = [("body", lift @ Matrix.Translation((0, 0, HIP)) @ Matrix.Rotation(0.10, 4, "X") @ Matrix.Rotation(0.06 * math.sin(swing), 4, "Z")
            @ Matrix.Translation((0, 0, -HIP)))]
    for side, offset in ((-1, 0), (1, math.pi)):
        a = 0.75 * math.sin(swing + offset)                       # + is leg forward (-y)
        bend = 0.25 + 0.95 * max(0.0, math.cos(swing + offset))    # folds as it comes through
        hip = lift @ Matrix.Translation((0.085 * side, 0, HIP)) @ Matrix.Rotation(-a, 4, "X")
        out += [("thigh", hip), ("shin", hip @ Matrix.Translation((0, 0, KNEE - HIP)) @ Matrix.Rotation(bend, 4, "X"))]
    return out


def main():
    out = sys.argv[sys.argv.index("--") + 1]
    frames, uvs = [], []
    for f in range(FRAMES):
        co, no = [], []
        for part, move in limbs(f / FRAMES):
            for verts, tris, colour in PARTS[part]:
                for t in tris:                                    # flat shaded: three fresh corners a triangle
                    a, b, c = (move @ verts[i] for i in t)
                    n = (b - a).cross(c - a).normalized()
                    for p in (a, b, c):
                        co.append((p.x, p.z, -p.y))
                        no.append((n.x, n.z, -n.y))
                    if f == 0:
                        uvs += [((NAMES.index(colour) + 0.5) / len(NAMES), 0.5)] * 3
        frames.append((np.array(co, np.float32), np.array(no, np.float32)))
    count = len(uvs)
    every = np.concatenate([f[0] for f in frames])
    every_floor = every[:, 1].min()
    for co, _ in frames:
        co[:, 1] -= every_floor
    every = np.concatenate([f[0] for f in frames])
    lo, hi = every.min(0), every.max(0)
    header = json.dumps({"verts": count, "tris": count // 3, "clips": {"walk": [0, FRAMES, SECONDS]},
                         "box": [lo.round(5).tolist(), hi.round(5).tolist()]}).encode()
    header += b" " * (-len(header) % 4)
    body = np.arange(count, dtype=np.uint16).tobytes()
    body += b"\0" * (-len(body) % 4)
    body += np.array(uvs, np.float32).tobytes()
    for co, no in frames:
        p, q = np.zeros((count, 4), np.uint16), np.zeros((count, 4), np.int8)
        p[:, :3] = np.round((co - lo) / (hi - lo) * 65535)
        q[:, :3] = np.round(no * 127)
        body += p.tobytes() + q.tobytes()
    with open(f"{out}/soldier.bin", "wb") as f:
        f.write(struct.pack("<I", len(header)) + header + body)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    w = 16 * len(NAMES)
    skin = bpy.data.images.new("skin", w, 16)
    row = []
    for x in range(w):
        h = COLOURS[NAMES[x // 16]]
        row += [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)] + [1.0]
    skin.pixels = row * 16
    skin.file_format = "PNG"
    skin.filepath_raw = f"{out}/soldier.png"
    skin.save()
    print("BAKED soldier", count, "verts")


main()
