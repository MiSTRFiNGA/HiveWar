// Glowing lines in the street: tracers, beams, sparks and lightning. Every one is a flat strip that turns to face the eye,
// white hot along its middle and coloured at its edge, all of them drawn in one call.
import * as THREE from 'three';

const VERTEX = `attribute vec3 a; attribute vec3 b; attribute vec4 tint; attribute vec2 shape; varying vec4 c; varying vec2 at; varying float hot;
void main(){ vec4 p = modelViewMatrix * vec4(a,1.), q = modelViewMatrix * vec4(b,1.); vec3 d = q.xyz - p.xyz; vec4 e = mix(p, q, position.y);
  vec3 n = normalize(cross(length(d) > .0001 ? normalize(d) : vec3(0.,0.,1.), normalize(-e.xyz)) + vec3(.00001)); e.xyz += n * position.x * shape.x;
  c = tint; hot = shape.y; at = position.xy; gl_Position = projectionMatrix * e; }`;
const FRAGMENT = `varying vec4 c; varying vec2 at; varying float hot;
void main(){ float d = abs(at.x), ends = smoothstep(0., .12, at.y) * smoothstep(1., .9, at.y), halo = pow(1. - d, 2.2), core = smoothstep(.34, .08, d) * hot;
  gl_FragColor = vec4((c.rgb * halo + vec3(core)) * c.a * ends, 1.); }`;

export class Streaks {
  constructor(max) {
    this.max = max; this.n = 0;
    const g = new THREE.InstancedBufferGeometry(), own = k => { const b = new THREE.InstancedBufferAttribute(new Float32Array(max * k), k); b.setUsage(THREE.DynamicDrawUsage); return b; };
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [name, k] of [['a', 3], ['b', 3], ['tint', 4], ['shape', 2]]) g.setAttribute(name, own(k));
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 3;
  }
  // From one point to another, `wide` metres to each side; hot: how white its middle is, 0 to 1.
  add(x0, y0, z0, x1, y1, z1, wide, [r, g, b], alpha = 1, hot = 1) {
    if (this.n >= this.max) return;
    const i = this.n++, { a, b: to, tint, shape } = this.mesh.geometry.attributes;
    a.setXYZ(i, x0, y0, z0); to.setXYZ(i, x1, y1, z1); tint.setXYZW(i, r, g, b, alpha); shape.setXY(i, wide, hot);
  }
  // A jagged bolt that never looks the same twice.
  bolt(x0, y0, z0, x1, y1, z1, wide, color, alpha = 1, jag = 0.35) {
    const n = Math.max(3, Math.min(9, Math.round(Math.hypot(x1 - x0, z1 - z0) * 1.4)));
    let px = x0, py = y0, pz = z0;
    for (let i = 1; i <= n; i++) {
      const f = i / n, k = i < n ? jag : 0, x = x0 + (x1 - x0) * f + (Math.random() - 0.5) * 2 * k, y = y0 + (y1 - y0) * f + (Math.random() - 0.5) * k, z = z0 + (z1 - z0) * f + (Math.random() - 0.5) * 2 * k;
      this.add(px, py, pz, x, y, z, wide, color, alpha);
      if (i < n && Math.random() < 0.3) this.add(x, y, z, x + (Math.random() - 0.5) * 1.6, y + (Math.random() - 0.3), z + (Math.random() - 0.5) * 1.6, wide * 0.5, color, alpha * 0.7);
      [px, py, pz] = [x, y, z];
    }
  }
  end() {
    const g = this.mesh.geometry; g.instanceCount = this.n; this.mesh.visible = this.n > 0; this.n = 0;
    for (const k of ['a', 'b', 'tint', 'shape']) g.attributes[k].needsUpdate = true;
  }
}
