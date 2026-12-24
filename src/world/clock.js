/* The launch clock: a swarm of lights hovering over the HACKATHON sign that re-forms every second.
   Each digit is a 5×7 matrix flown by its own small crew; when it changes, only the lights that must move
   do, on eased arcs. They rise from the coastline at the start, part around the cursor, and scatter
   into the sky as the visitor scrolls toward the launch (scrubbed, so it reverses). */
import * as THREE from 'three';

const GLYPH = ['01110100011001110101110011000101110', '00100011000010000100001000010001110', '01110100010000100010001000100011111', '11111000100010000010000011000101110', '00010001100101010010111110001000010', '11111100001111000001000011000101110', '00110010001000011110100011000101110', '11111000010001000100010000100001000', '01110100011000101110100011000101110', '01110100011000101111000010001001100'];
const DOTS = GLYPH.map(g => [...g].map((c, i) => c === '1' ? [i % 5, 6 - Math.floor(i / 5)] : null).filter(Boolean));
const CREW = 20, PAIR = 11, GAP = 5, COLS = 4 * PAIR + 3 * GAP - 1;      // in units of dot pitch
export const CLOCK_SPAN = COLS;
const ease = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (t * 6 - 15) + 10);
const slotX = i => (i >> 1) * (PAIR + GAP) + (i & 1) * 6;

export class LaunchClock {
  constructor(launch, small) {
    this.launch = launch; this.group = new THREE.Group(); this.t = 0; this.born = null; this.digits = new Array(8).fill(-1);
    this.L = [];
    for (let s = 0; s < 8; s++) for (let k = 0; k < CREW; k++) this.L.push(this.light(s));
    for (let c = 0; c < 3; c++) for (const y of [2, 4]) { const l = this.light(-1); l.x1 = (c + 1) * PAIR + c * GAP + 1.5; l.x0 = l.x1; l.y1 = l.y0 = y; l.a0 = l.a1 = 0.75; this.L.push(l); }
    const n = this.L.length, g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); this.fx = new THREE.BufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos); g.setAttribute('fx', this.fx);
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !small, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, toneMapped: false, uniforms: { uPx: { value: 1 } },
      vertexShader: `attribute vec2 fx; uniform float uPx; varying float vA, vY;
        void main(){ vA = fx.x; vY = fx.y; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          float unit = length(modelMatrix[0].xyz); gl_PointSize = 2.5 * unit * uPx * projectionMatrix[1][1] / -mv.z; }`,
      fragmentShader: `varying float vA, vY; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;
          float core = 1. - smoothstep(.27, .36, r), halo = pow(1. - r, 2.4) * .3;
          vec3 c = mix(vec3(.96, .34, .08), vec3(1., .6, .22), smoothstep(0., .5, vY)); c = mix(c, vec3(1., .8, .55), smoothstep(.45, 1., vY));
          // premultiplied: each light carries a soft dusk shadow, so it stays legible over the white hull
          gl_FragColor = vec4(c * (core * .92 + halo) * vA, max(core, pow(1. - r, .8) * .62) * vA); }` });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 7; this.group.add(this.points);
    this.label = this.makeLabels(small ? 2.1 : 1.6, small); this.group.add(this.label);
    this.ray = new THREE.Raycaster(); this.ndc = new THREE.Vector2(); this.plane = new THREE.Plane(); this.hit = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.p = new THREE.Vector3();
  }
  light(slot) {
    const r = Math.random;
    return { slot, dot: -1, x0: 0, y0: 3, x1: 0, y1: 3, a0: 0, a1: 0, at: -9, dur: 0.6, seed: r() * 6.28, bow: 1 + r() * 2.5, ox: 0, oy: 0,
      hx: (r() - 0.5) * 150, hy: -6 - r() * 2, hz: -60 - r() * 60, hd: r() * 0.9,             // home: down on the coastline
      sx: (r() - 0.5) * 50, sy: 14 + r() * 46, sz: (r() - 0.5) * 40, sd: r() * 0.45 };        // scatter: up and away
  }
  /* captions are drawn once, in the page's own typeface, on the same plane as the lights */
  makeLabels(size, small) {
    const k = 26, w = (COLS + 4) * k, h = 14.6 * k, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.fillStyle = '#FFBC6C'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(10,5,30,.9)'; x.shadowBlur = 10; const X = u => (u + 2) * k, Y = u => h - (u + 3.4) * k;
    x.font = `600 ${size * k}px Lexend, sans-serif`; if ('letterSpacing' in x) x.letterSpacing = (small ? 0.1 : 0.2) * size * k + 'px';
    x.textAlign = 'center'; ['DAYS', 'HOURS', 'MINUTES', 'SECONDS'].forEach((s, i) => x.fillText(s, X(i * (PAIR + GAP) + 5 + 0.15), Y(small ? -2.2 : -2)));
    x.textAlign = 'left'; x.fillText('HACKATHON LAUNCHES IN', X(-0.4), Y(small ? 8.4 : 8.8));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(COLS + 4, 14.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: !small, toneMapped: false, opacity: 0, fog: false }));
    m.position.set(COLS / 2, 14.6 / 2 - 3.4, 0); m.renderOrder = 7; return m;
  }
  setDigit(s, d) {
    const crew = this.L.slice(s * CREW, (s + 1) * CREW), want = DOTS[d], x0 = slotX(s), free = [], open = new Set(want.map((_, i) => i)), first = this.digits[s] < 0;
    crew.forEach(l => { const i = l.a1 > 0 ? want.findIndex((w, j) => open.has(j) && w[0] + x0 === l.x1 && w[1] === l.y1) : -1; if (i >= 0) open.delete(i); else free.push(l); });
    const go = (l, x, y, a) => { l.x0 = l.cx ?? x; l.y0 = l.cy ?? y; l.a0 = first ? a : l.a1; l.x1 = x; l.y1 = y; l.a1 = a; l.at = this.t + Math.random() * 0.12; l.dur = 0.42 + Math.random() * 0.16; };
    for (const i of open) {   // the nearest free light takes the job; lit ones first
      const wx = want[i][0] + x0, wy = want[i][1]; let b = 0, bd = 1e9;
      free.forEach((l, j) => { const q = (l.x1 - wx) ** 2 + (l.y1 - wy) ** 2 + (l.a1 > 0 ? 0 : 30); if (q < bd) { bd = q; b = j; } });
      go(free.splice(b, 1)[0], wx, wy, 1);
    }
    free.forEach(l => { if (l.a1 > 0 || first) go(l, l.a1 > 0 ? l.x1 : x0 + 2, l.a1 > 0 ? l.y1 : 3, 0); });
    this.digits[s] = d;
  }
  /* out: 0 formed … 1 scattered */
  update(dt, out, camera, mx, my, height) {
    const left = Math.ceil((this.launch - Date.now()) / 1000); this.group.visible = left > 0 && out < 1; if (!this.group.visible) return;
    this.t += dt; if (this.born === null) this.born = this.t; const age = this.t - this.born;
    const v = [Math.min(99, Math.floor(left / 86400)), Math.floor(left % 86400 / 3600), Math.floor(left % 3600 / 60), left % 60];
    v.forEach((n, i) => { const a = Math.floor(n / 10), b = n % 10; if (this.digits[i * 2] !== a) this.setDigit(i * 2, a); if (this.digits[i * 2 + 1] !== b) this.setDigit(i * 2 + 1, b); });
    this.mat.uniforms.uPx.value = height / 2;
    // where the cursor meets the clock's plane, in dot units
    let cx = 1e4, cy = 1e4;
    if (mx !== null && out < 0.5) {
      this.ray.setFromCamera(this.ndc.set(mx, -my), camera); this.group.getWorldQuaternion(this.q); this.group.getWorldPosition(this.p);
      this.plane.setFromNormalAndCoplanarPoint(this.hit.set(0, 0, 1).applyQuaternion(this.q), this.p); const h = this.ray.ray.intersectPlane(this.plane, this.hit); if (h) { this.group.worldToLocal(h); cx = h.x; cy = h.y; }
    }
    const k = 1 - Math.exp(-dt / 0.11), P = this.pos.array, A = this.fx.array;
    this.L.forEach((l, i) => {
      const u = ease((this.t - l.at) / l.dur), arc = Math.sin(u * Math.PI);
      let x = l.x0 + (l.x1 - l.x0) * u, y = l.y0 + (l.y1 - l.y0) * u, z = arc * l.bow * Math.min(1, Math.hypot(l.x1 - l.x0, l.y1 - l.y0) / 3), a = l.a0 + (l.a1 - l.a0) * u; l.cx = x; l.cy = y;
      if (l.slot < 0) a *= 0.7 + 0.3 * Math.cos((this.launch - Date.now()) / 1000 * Math.PI * 2);
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy), f = d < 6 ? (1 - d / 6) ** 2 * 5 : 0; l.ox += (dx / (d + 0.01) * f - l.ox) * k; l.oy += (dy / (d + 0.01) * f - l.oy) * k; x += l.ox; y += l.oy;
      x += Math.sin(this.t * 1.1 + l.seed) * 0.05; y += Math.cos(this.t * 1.4 + l.seed * 2) * 0.06;
      const rise = ease((age - 0.25 - l.hd) / 1.5); if (rise < 1) { x = l.hx + COLS / 2 + (x - l.hx - COLS / 2) * rise; y = l.hy + (y - l.hy) * rise + Math.sin(rise * Math.PI) * 5; z = l.hz * (1 - rise); a *= Math.min(1, rise * 4); }
      const o = ease((out - l.sd) / 0.55); if (o > 0) { x += l.sx * o; y += l.sy * o; z += l.sz * o; a *= 1 - o; }
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; A[i * 2] = a * (0.92 + 0.08 * Math.sin(this.t * 5 + l.seed * 3)); A[i * 2 + 1] = Math.min(1, Math.max(0, y / 6));
    });
    this.pos.needsUpdate = this.fx.needsUpdate = true;
    this.label.material.opacity = ease((age - 1.7) / 0.7) * (1 - ease(out / 0.35));
  }
}
