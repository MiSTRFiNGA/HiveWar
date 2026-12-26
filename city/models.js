// Crowd models (tools/bake_crowd.py, tools/make_soldier.py): one small mesh whose motion is stored in textures,
// so hundreds can be drawn in a single call, each at its own moment of its own clip.
import * as THREE from 'three';

const ROW = 2048;                                   // texels in a row of the motion textures

function pad(parts, Type) {
  const rows = Math.ceil(parts.length / 4 / ROW), out = new Type(rows * ROW * 4);
  out.set(parts);
  return { data: out, rows };
}

function texture(parts, Type, type, internal) {
  const { data, rows } = pad(parts, Type);
  const t = new THREE.DataTexture(data, ROW, rows, THREE.RGBAIntegerFormat, type);
  t.internalFormat = internal;
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}

function parse(buffer) {
  const headLen = new DataView(buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, headLen)));
  let at = 4 + headLen;
  const index = new Uint16Array(buffer, at, head.tris * 3);
  at += Math.ceil(index.byteLength / 4) * 4;
  const uv = new Float32Array(buffer, at, head.verts * 2);
  at += uv.byteLength;
  const frames = Object.values(head.clips).reduce((n, c) => n + c[1], 0), step = head.verts * 12;
  const pos = new Uint16Array(head.verts * 4 * frames), nor = new Int8Array(head.verts * 4 * frames);
  for (let f = 0; f < frames; f++) {
    pos.set(new Uint16Array(buffer, at + f * step, head.verts * 4), f * head.verts * 4);
    nor.set(new Int8Array(buffer, at + f * step + head.verts * 8, head.verts * 4), f * head.verts * 4);
  }
  return { head, index, uv, pos, nor };
}

const DECLARE = `
uniform highp usampler2D motionPos; uniform highp isampler2D motionNor;
uniform vec3 boxLo, boxSize; uniform int vertCount;
attribute vec3 moment;                               // frame, next frame, blend
ivec2 spot(float frame) { int i = int(frame + .5) * vertCount + gl_VertexID; return ivec2(i % ${ROW}, i / ${ROW}); }
vec3 posAt(float f) { return boxLo + vec3(texelFetch(motionPos, spot(f), 0).xyz) / 65535. * boxSize; }
vec3 norAt(float f) { return vec3(texelFetch(motionNor, spot(f), 0).xyz) / 127.; }
`;

function animate(material, uniforms) {
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + DECLARE)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(norAt(moment.x), norAt(moment.y), moment.z));')
      .replace('#include <begin_vertex>', 'vec3 transformed = mix(posAt(moment.x), posAt(moment.y), moment.z);');
  };
  material.customProgramCacheKey = () => 'crowd';
  return material;
}

export class Crowd {
  constructor(buffer, skin, max, glow = 0) {
    const { head, index, uv, pos, nor } = parse(buffer);
    this.clips = head.clips;
    this.max = max;
    const g = new THREE.InstancedBufferGeometry();
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(head.verts * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(head.verts * 3), 3));
    this.moment = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('moment', this.moment);
    const lo = head.box[0], hi = head.box[1], uniforms = {
      motionPos: { value: texture(pos, Uint16Array, THREE.UnsignedShortType, 'RGBA16UI') },
      motionNor: { value: texture(nor, Int8Array, THREE.ByteType, 'RGBA8I') },
      boxLo: { value: new THREE.Vector3(...lo) },
      boxSize: { value: new THREE.Vector3(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) },
      vertCount: { value: head.verts },
    };
    const skinned = new THREE.MeshStandardMaterial({ map: skin, roughness: 0.62 });
    if (glow) { skinned.emissive = new THREE.Color(0xffffff); skinned.emissiveMap = skin; skinned.emissiveIntensity = glow; }
    this.mesh = new THREE.InstancedMesh(g, animate(skinned, uniforms), max);
    this.mesh.customDepthMaterial = animate(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), uniforms);
    this.mesh.setColorAt(0, new THREE.Color(1, 1, 1));
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    this.n = 0;
  }

  begin() { this.n = 0; }

  // Stand one body at x, y, z: height in metres, turned by `yaw`, tipped forward by `pitch`, `t` seconds into `clip`.
  add(x, y, z, height, yaw, clip, t, color, loop = true, pitch = 0) {
    if (this.n >= this.max) return;
    const c = this.clips[clip] || this.clips.walk || this.clips.still, i = this.n++;
    const at = t / c[2] * (loop ? c[1] : c[1] - 1);
    const f = loop ? ((at % c[1]) + c[1]) % c[1] : Math.max(0, Math.min(c[1] - 1, at)), a = Math.floor(f);
    this.moment.setXYZ(i, c[0] + a, c[0] + (loop ? (a + 1) % c[1] : Math.min(c[1] - 1, a + 1)), f - a);
    const s = Math.sin(yaw) * height, k = Math.cos(yaw) * height;
    const p = Math.sin(pitch), q = Math.cos(pitch);
    this.mesh.instanceMatrix.array.set([k, 0, -s, 0, s * p, height * q, k * p, 0, s * q, -height * p, k * q, 0, x, y, z, 1], i * 16);
    this.mesh.instanceColor.array.set([color.r, color.g, color.b], i * 3);
  }

  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = this.moment.needsUpdate = true;
  }
}

// A street prop: the same file, one still frame, as an ordinary mesh.
export function still(buffer, skin) {
  const { head, index, uv, pos, nor } = parse(buffer), [lo, hi] = head.box, g = new THREE.BufferGeometry();
  const p = new Float32Array(head.verts * 3), n = new Float32Array(head.verts * 3);
  for (let i = 0; i < head.verts; i++) for (let k = 0; k < 3; k++) {
    p[i * 3 + k] = lo[k] + pos[i * 4 + k] / 65535 * (hi[k] - lo[k]);
    n[i * 3 + k] = nor[i * 4 + k] / 127;
  }
  g.setIndex(new THREE.BufferAttribute(index.slice(), 1));
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv.slice(), 2));
  skin.flipY = false; skin.needsUpdate = true;                        // baked paint starts at the top, as in the crowds
  return { geometry: g, material: new THREE.MeshStandardMaterial({ map: skin, roughness: 0.62 }) };
}
