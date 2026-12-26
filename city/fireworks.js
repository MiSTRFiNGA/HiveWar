// The fireworks for a cleared level, drawn by the city's own renderer over the results. The show itself (rockets, bursts,
// timing) is SHOW in index.html; this only turns its lights into sprites. Metres, you at the origin looking along -z.
import * as THREE from 'three';

const MAX = 2600;
const FLOATS = 11;                               // per spark: head(3) tail(3) width colour(3) comet

export class Fireworks {
  constructor(fov) {
    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 20);
    this.scene = new THREE.Scene();
    const g = new THREE.InstancedBufferGeometry(), data = this.data = new THREE.InstancedInterleavedBuffer(new Float32Array(MAX * FLOATS), FLOATS).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [name, size, at] of [['head', 3, 0], ['tail', 3, 3], ['wide', 1, 6], ['tint', 3, 7], ['comet', 1, 10]]) g.setAttribute(name, new THREE.InterleavedBufferAttribute(data, size, at));
    const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `attribute vec3 head, tail, tint; attribute float wide, comet; varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {                                                  // a dot or a streak, turned to face you
          vec3 d = tail - head, v = normalize(-(head + tail) * .5); len = length(d); w = wide; c = tint; tailed = comet;
          vec3 dir, side;
          if (len < 1e-5) { side = normalize(cross(v, vec3(0., 1., .001))); dir = cross(side, v); len = 0.; }
          else { dir = d / len; side = cross(dir, v); side = length(side) < 1e-5 ? vec3(1., 0., 0.) : normalize(side); }
          float t = mix(-w, len + w, position.y); at = vec2(position.x * w, t);
          gl_Position = projectionMatrix * viewMatrix * vec4(head + dir * t + side * at.x, 1.); }`,
      fragmentShader: `varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {
          float dist = length(vec2(at.x, at.y - clamp(at.y, 0., len))) / w, fade = 1., white = .7;
          if (tailed > .5) { float along = clamp(at.y / max(len, 1e-5), 0., 1.); fade = (1. - along) * (1. - along);
            dist = min(length(at) / w, dist / mix(.55, .12, along)); white = .9 * fade * fade; }
          if (dist >= 1.) discard;
          float bright = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4((c * (1. - dist) * (1. - dist) + vec3(1., .97, .9) * bright * exp(-dist * dist * 14.) * white) * fade, 0.); }`,
    }));
    mesh.frustumCulled = false; this.geometry = g; this.scene.add(mesh);
  }

  /** `lights`: SHOW's list of what glows now. */
  draw(renderer, aspect, lights) {
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    lights.slice(0, MAX).forEach((s, i) => this.data.array.set([...s.head, ...s.tail, s.wide, ...s.col.map(v => v * s.alpha), s.streak ? 1 : 0], i * FLOATS));
    this.geometry.instanceCount = Math.min(MAX, lights.length); this.data.needsUpdate = true;
    renderer.render(this.scene, this.camera);
  }
}
