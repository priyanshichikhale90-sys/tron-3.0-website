/* TRON 3.0 · v4 director.
   Two worlds composited every frame, the way space VFX is done:
     far  — kilometres: the Earth, its atmosphere, the sun, the Milky Way (own camera, own depth range)
     near — metres: the pad, the vehicle, its fire, smoke and the cloud deck
   Scroll position (in screens) is the timeline. Shots are orbits around pivots; every beat is a
   function of scroll, so it scrubs both ways and stops anywhere. */
import * as THREE from 'three';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { Rocket } from './rocket.js';
import { HonkWord } from './type3d.js';
import { LaunchClock, CLOCK_SPAN } from './clock.js';
import { makeEnvMaps, makePad, GROUND_Y } from './environment.js';
import { makePlume, Smoke, makeCloudLayer, makeVaporCone } from './fx.js';
import { makePost } from './post.js';
import { makePlanet, makeSkyDome, makeSun, R_EARTH } from './planet.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, sat = v => clamp(v, 0, 1), lerp = (a, b, t) => a + (b - a) * t;
const ss = t => { t = sat(t); return t * t * (3 - 2 * t); };
const ss2 = t => { t = sat(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const rng = (v, a, b) => sat((v - a) / (b - a));
const bump = (v, a, b, c, d) => ss(rng(v, a, b)) * (1 - ss(rng(v, c, d)));

/* the timeline, in screens of scroll (shared with the interface) */
export const T = {
  dolly: 0.55, macro: 0.95, dim: 1.3, ignite: 1.86, release: 2.02, cut: 2.68,
  mission: 3.3, turn: 3.6, who: 4.15, seats: 5.05, plan: 5.87, sunrise: 6.12, prizes: 6.77, finale: 7.42, flare: 7.87, end: 8.12
};

const shot = (s, pivot, az, el, dist, look, fov, so = 0, roll = 0) => ({ s, pivot: new THREE.Vector3(...pivot), az, el, dist, look: new THREE.Vector3(...look), fov, so, roll });
/* the ground: establishing → through the letters → along the hull → the side → the engines → locked-off liftoff */
const ACT1 = (m, h) => [   // h: the phone's establishing shot, fitted between the copy and the clock
  // establishing: a slow push-in while you read (rest, but alive)
  shot(0.00, [0, 1, 0], m ? 0.1 : 0.38, m ? 0.04 : 0.05, m ? h.d : 96, m ? [0, h.y, 8] : [-14, 15.5, 6], m ? 44 : 34),
  shot(0.24, [0, 1, 0], m ? 0.09 : 0.33, m ? 0.04 : 0.045, m ? h.d * 0.93 : 86, m ? [0, h.y - 4, 8] : [-12, 14.5, 6], m ? 44 : 35),
  // the dolly: low across the pad, through the letters
  shot(0.58, [0, -3.5, 0], 0.08, 0.0, m ? 40 : 32, [0, 6, 0], m ? 52 : 44),
  // macro on the livery, then a slow crane up the hull while the statement reads
  shot(0.96, [0, 15.5, 0], 0.78, 0.03, 10.5, [0, 15.5, 0], 34, 0, 0.03),
  shot(1.18, [0, 24, 0], 0.9, 0.05, 11.5, [0, 25.5, 0], 34, 0, 0.02),
  // pull back round the vehicle to reveal its scale as the lights begin to die (anticipation)
  shot(1.46, [0, 10, 0], 0.32, -0.02, m ? 110 : 82, [0, 26, 0], m ? 44 : 36, m ? 0 : -6),
  shot(1.66, [0, 8, 0], 0.4, -0.03, m ? 96 : 70, [0, 22, 0], m ? 44 : 37, m ? 0 : -4),
  // down to the engines for ignition, easing back as the light floods the pad
  shot(1.86, [0, -3, 0], 0.56, -0.06, m ? 44 : 36, [0, 5, 0], m ? 48 : 40),
  shot(2.04, [0, -3, 0], 0.6, -0.06, m ? 54 : 44, [0, 7, 0], m ? 48 : 40),
  // locked off and wide: the weight leaves the ground; a slow crane keeps it breathing
  shot(2.24, [0, 6, 0], 0.22, -0.02, m ? 190 : 140, [0, 30, 0], m ? 46 : 36),
  shot(2.68, [0, 12, 0], 0.2, -0.01, m ? 200 : 150, [0, 34, 0], m ? 50 : 40)
];
/* the sky and orbit (vehicle at the origin): burst through the deck → wide above the clouds → gravity turn → night pass → sunrise → payload → the burn into the sun */
const ACT2 = m => [
  // burst out of the deck, chasing from below
  shot(2.68, [0, 24, 0], 3.0, -0.35, m ? 120 : 92, [0, 34, 0], m ? 50 : 40),
  shot(2.98, [0, 24, 0], 2.85, -0.18, m ? 170 : 130, [0, 36, 0], m ? 48 : 39, m ? 0 : 40),
  // the mission: wide over the sunset deck, the vehicle climbing on the right third (slow orbit creep)
  shot(3.3, [0, 24, 0], 2.55, 0.02, m ? 420 : 320, [0, 40, 0], m ? 46 : 38, m ? 0 : 135),
  shot(3.52, [0, 24, 0], 2.45, 0.04, m ? 440 : 340, [0, 42, 0], m ? 46 : 38, m ? 0 : 135),
  // the gravity turn, close and above
  shot(3.8, [0, 0, -10], 2.2, 0.25, m ? 120 : 92, [0, 0, -14], m ? 46 : 38),
  // who can join: alongside over the night side, drifting with it
  shot(4.15, [0, 0, -10], 1.62, 0.12, m ? 130 : 94, [0, m ? -62 : -14, -10], m ? 46 : 38, m ? 0 : -52),
  shot(4.48, [0, 0, -10], 1.45, 0.1, m ? 132 : 98, [0, m ? -62 : -14, -10], m ? 46 : 38, m ? 0 : -52),
  // the last call: we pull ahead and it slips out of frame, clearing the stage for the words; then, from under the
  // vehicle and looking up into the stars, it surges back in from the lower left and overtakes us in one rising arc,
  // its fire drawn along beneath the countdown. Being overtaken is what puts us behind it for the pull-back.
  shot(4.72, [0, 0, -20], 1.5, -0.08, m ? 200 : 118, [0, m ? 46 : 26, m ? -108 : -114], m ? 46 : 38, 0, -0.05),
  shot(4.86, [0, 0, -26], 1.42, -0.18, m ? 236 : 132, [0, m ? 90 : 48, m ? -100 : -98], m ? 46 : 38, 0, -0.13),
  shot(5.05, [0, 0, -26], 1.32, -0.2, m ? 240 : 136, [0, m ? 76 : 38, m ? -36 : -29], m ? 46 : 38, 0, -0.15),
  shot(5.26, [0, 0, -26], 1.16, -0.16, m ? 244 : 142, [0, m ? 50 : 31, m ? -16 : -10], m ? 46 : 38, 0, -0.12),
  // a long pull-back: it keeps going, shrinking away ahead of us as the view opens onto the horizon
  shot(5.67, [0, 0, -6], 0.6, 0.04, m ? 330 : 240, [m ? -190 : -225, m ? 14 : 16, -260], m ? 48 : 40, 0, -0.04),
  shot(5.95, [0, 0, -14], 0.42, 0.05, m ? 350 : 235, [m ? -500 : -760, -120, -900], m ? 50 : 42),
  shot(6.17, [0, 0, -18], 0.55, 0.055, m ? 340 : 235, [m ? -560 : -820, -110, -900], m ? 50 : 42),
  // swing in alongside, then round toward the nose as the fairing opens
  shot(6.49, [0, 0, -40], 1.2, 0.16, m ? 200 : 150, [0, -6, -44], m ? 46 : 38, m ? 0 : 52),
  shot(6.82, [0, 0, -52], m ? 2.05 : 2.42, 0.3, m ? 78 : 62, [0, m ? 15 : 0, m ? -42 : -52], 34, m ? 0 : 23),   // the vehicle holds the right half; the words own the left
  shot(7.07, [0, 0, -52], m ? 2.2 : 2.46, 0.24, m ? 82 : 74, [0, m ? 14 : 0, m ? -42 : -52], 34, m ? 0 : 30),
  // a wide pass, then behind the stage as it burns for the sun
  shot(7.31, [0, 0, -30], 1.3, 0.26, m ? 190 : 150, [0, -10, -40], m ? 48 : 40),
  shot(7.67, [0, 0, -24], 0.7, 0.14, m ? 130 : 96, [0, -60, -900], m ? 50 : 42),
  shot(8.12, [0, 0, -24], 0.5, 0.12, m ? 130 : 96, [0, -60, -900], m ? 50 : 42)
];

/* ---------- the camera rig ----------
   Shots are authored as orbits (pivot, azimuth, elevation, distance, aim, lens). Every channel is then a
   monotone cubic spline over scroll (Fritsch–Butland tangents): velocity is continuous through every key,
   so the camera never stops dead or lurches; extremes don't overshoot. The aim is splined as a direction,
   so turns have an even angular speed instead of whipping toward a far target. */
const CH = ['px', 'py', 'pz', 'az', 'el', 'ld', 'dx', 'dy', 'dz', 'fov', 'roll'];
function buildRig(keys) {
  const pts = keys.map(k => {
    const pos = new THREE.Vector3(Math.sin(k.az) * Math.cos(k.el) * k.dist, Math.sin(k.el) * k.dist, Math.cos(k.az) * Math.cos(k.el) * k.dist).add(k.pivot);
    const look = k.look.clone(); look.x -= Math.cos(k.az) * k.so; look.z += Math.sin(k.az) * k.so;
    const d = look.sub(pos).normalize();
    return { s: k.s, px: k.pivot.x, py: k.pivot.y, pz: k.pivot.z, az: k.az, el: k.el, ld: Math.log(k.dist), dx: d.x, dy: d.y, dz: d.z, fov: k.fov, roll: k.roll };
  });
  for (let i = 1; i < pts.length; i++) { while (pts[i].az - pts[i - 1].az > Math.PI) pts[i].az -= Math.PI * 2; while (pts[i].az - pts[i - 1].az < -Math.PI) pts[i].az += Math.PI * 2; }
  const n = pts.length, tan = {};
  for (const c of CH) {
    const m = new Array(n).fill(0);
    for (let i = 1; i < n - 1; i++) {
      const h0 = pts[i].s - pts[i - 1].s, h1 = pts[i + 1].s - pts[i].s, d0 = (pts[i][c] - pts[i - 1][c]) / h0, d1 = (pts[i + 1][c] - pts[i][c]) / h1;
      m[i] = d0 * d1 <= 0 ? 0 : 3 * (h0 + h1) / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1);
    }
    tan[c] = m;   // ends at rest: the film starts and finishes with a settled camera
  }
  return { pts, tan };
}
const _o = {};
function sampleRig(rig, s, out) {
  const P = rig.pts, n = P.length; let i = 0;
  if (s <= P[0].s) i = 0; else if (s >= P[n - 1].s) i = n - 2; else while (i < n - 2 && s > P[i + 1].s) i++;
  const a = P[i], b = P[i + 1], h = b.s - a.s, t = clamp((s - a.s) / h, 0, 1);
  const t2 = t * t, t3 = t2 * t, h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
  for (const c of CH) _o[c] = h00 * a[c] + h10 * h * rig.tan[c][i] + h01 * b[c] + h11 * h * rig.tan[c][i + 1];
  const dist = Math.exp(_o.ld);
  out.pivot.set(_o.px, _o.py, _o.pz);
  out.pos.set(Math.sin(_o.az) * Math.cos(_o.el) * dist, Math.sin(_o.el) * dist, Math.cos(_o.az) * Math.cos(_o.el) * dist).add(out.pivot);
  const dir = _pa.set(_o.dx, _o.dy, _o.dz).normalize();
  out.look.copy(out.pos).addScaledVector(dir, Math.max(50, dist)); out.fov = _o.fov; out.roll = _o.roll;
  return out;
}
const _pa = new THREE.Vector3();

export class Director {
  constructor(canvas, { quality = 'high', tex, launch, onReady } = {}) {
    this.q = quality; this.mob = innerWidth < 900;
    const R = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: quality !== 'low', powerPreference: 'high-performance', stencil: false });
    R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.95; R.outputColorSpace = THREE.SRGBColorSpace;
    R.shadowMap.enabled = quality !== 'low'; R.shadowMap.type = THREE.PCFShadowMap;

    /* far world (km) */
    this.far = new THREE.Scene(); this.farCam = new THREE.PerspectiveCamera(36, 1, 0.5, 2e6);
    this.sun = makeSun(); this.far.add(this.sun.mesh);
    /* near world (m) */
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#2a1650', 0.0019);
    this.camera = new THREE.PerspectiveCamera(34, 1, 0.5, 30000);
    this.env = makeEnvMaps(R); this.scene.environment = this.env.pad;
    this.hemi = new THREE.HemisphereLight('#5a46b8', '#07050d', 0.32); this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight('#ffe0bd', 3.2); this.key.position.set(-70, 46, 52); this.key.target.position.set(0, 20, 0); this.scene.add(this.key, this.key.target);
    this.key.castShadow = quality !== 'low'; const sc = this.key.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 70; sc.bottom = -16; sc.near = 10; sc.far = 220;
    this.key.shadow.mapSize.set(quality === 'high' ? 2048 : 1024, quality === 'high' ? 2048 : 1024); this.key.shadow.bias = -0.0004; this.key.shadow.normalBias = 0.04;
    this.rim = new THREE.DirectionalLight('#8f73ff', 1.4); this.rim.position.set(50, 30, -60); this.scene.add(this.rim);
    this.fire = new THREE.PointLight('#ff8a3d', 0, 300, 1.6); this.scene.add(this.fire);

    this.act1 = new THREE.Group(); this.scene.add(this.act1);
    this.pad = makePad({ reflect: quality === 'high' ? 1024 : quality === 'mid' ? 512 : 0 }); this.act1.add(this.pad.group);
    this.word = new HonkWord('HACKATHON', { size: this.mob ? 6.2 : 7.2, depth: 0.5, layers: quality === 'low' ? 10 : 20, glow: 0.22 });
    this.word.group.position.set(this.mob ? 0 : -9, GROUND_Y + 0.05, 24); this.word.group.rotation.y = this.mob ? 0.04 : 0.2; this.act1.add(this.word.group);
    if (launch > Date.now()) { this.clock = new LaunchClock(launch, this.mob); this.act1.add(this.clock.group); this.word.ready.then(() => this.placeClock()); }

    this.act2 = new THREE.Group(); this.act2.visible = false; this.scene.add(this.act2);
    this.clouds = [0, 1, 2, 3].map(i => { const c = makeCloudLayer(4200, i * 13.7, i % 2 ? '#f2c7b0' : '#d9b6c8'); this.act2.add(c); return c; });

    this.rocket = new Rocket(); this.scene.add(this.rocket.root);
    this.plumes = { core: makePlume({ radius: 1.15, length: 46 }), b: [0, 1, 2, 3].map(() => makePlume({ radius: 0.6, length: 30 })) };
    this.plumes.core.position.y = -1.7; this.rocket.core.add(this.plumes.core);
    this.plumes.b.forEach((p, i) => { p.position.y = -1.85; this.rocket.boosters[i].g.add(p); });
    this.cone = makeVaporCone(); this.cone.position.y = 33; this.rocket.core.add(this.cone);
    this.smoke = new Smoke(quality === 'low' ? 160 : quality === 'mid' ? 260 : 420); this.scene.add(this.smoke.mesh);

    /* composite: far pass, then near pass over it (depth cleared), then the lens */
    this.post = makePost(R, this.scene, this.camera, { bloom: true, half: quality !== 'high', farScene: this.far, farCamera: this.farCam });

    this.cam = { pivot: new THREE.Vector3(), pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 34, roll: 0 };
    this.s = 0; this.sS = 0; this.vel = 0; this.time = 0; this.mx = 0; this.my = 0; this.mxs = 0; this.mys = 0;
    this.acc = { vent: 0, smoke: 0, steam: 0, spark: 0 }; this.lastSep = [0, 0, 0, 0]; this.lastFair = 0;
    this.v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]; this.q = quality;
    this.sunDir = new THREE.Vector3(0, 0, 1); this._dq = new THREE.Quaternion(); this._ax = new THREE.Vector3(1, 0, 0);
    this.hero = { d: 215, y: 44 }; this.nx = this.ny = 0;
    this.shots1 = buildRig(ACT1(this.mob, this.hero)); this.shots2 = buildRig(ACT2(this.mob));
    this.ready = (async () => {
      const [planet, sky] = await Promise.all([makePlanet(R, tex), makeSkyDome(tex)]);
      this.planet = planet; this.sky = sky; this.far.add(sky.mesh, planet.group);
      await this.word.ready; onReady && onReady();
    })();
    this.resize();
  }

  resize() {
    // phones: the canvas is as tall as the screen without its address bar, so measure it rather than the window
    const w = innerWidth, h = this.h = this.renderer.domElement.clientHeight || innerHeight, mob = w < 900;
    const pr = Math.min(devicePixelRatio || 1, this.q === 'high' ? 1.75 : this.q === 'mid' ? 1.35 : 1);
    this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h, false);
    this.camera.aspect = this.farCam.aspect = w / h; this.camera.updateProjectionMatrix(); this.farCam.updateProjectionMatrix();
    this.post.setSize(w, h, pr);
    if (mob !== this.mob) { this.mob = mob; this.shots1 = buildRig(ACT1(mob, this.hero)); this.shots2 = buildRig(ACT2(mob)); }
    this.frameCopy(this.copy);
  }
  /* phones: the page tells us where its words sit, and the shots are framed to stay clear of them.
     c = { vh, hero, mission, seats, prizes,
     join: where the copy ends (px); cta: the middle of the last button } */
  frameCopy(c) {
    this.copy = c;
    if (this.mob && c) {
      const H = this.h, W = innerWidth, wide = this.wide = W > c.vh * 1.2, ch = W * (wide ? 0.097 : 0.185), top = c.vh - Math.max(30, c.vh * 0.1 - 24) - ch;   // the clock's top edge
      this.clockY = 1 - 2 * (top + ch / 2) / H;
      const nose = wide ? 74 : c.hero + Math.max(14, c.vh * 0.025), d = clamp(79.5 * H / Math.max(1, top - 18 - nose), 150, 430);
      this.hero = { d, y: 54.6 - (0.5 - nose / H) * 0.808 * d };
      this.shots1 = buildRig(ACT1(true, this.hero));
    }
    this.word.group.scale.setScalar(this.mob ? clamp(this.hero.d / 215, 1, 1.8) : 1);
    this.placeClock();
  }
  /* phones: slide the picture (px) so the vehicle passes beside or below the words, never behind them */
  nudge(s) {
    const c = this.copy; if (!this.mob || !c) return [0, 0]; const H = this.h, W = innerWidth, below = (y, at) => clamp(y - at * H, 0, H * 0.16);
    const mi = bump(s, 2.95, 3.2, 3.42, 3.7), se = bump(s, 4.84, 5.0, 5.12, 5.4), pl = bump(s, 5.5, 5.82, 6.02, 6.3), pr = bump(s, 6.55, 6.76, 6.9, 7.15), en = ss(rng(s, 7.6, 8.05));
    return [(this.wide ? 0.25 * W * (1 - ss(rng(s, 0.08, 0.5))) : 0) + mi * (this.wide ? -0.155 : -0.085) * W + pl * (Math.min(0.34 * W, 170) - 0.086 * H), mi * below(c.mission + 12, 0.455) + se * below(c.seats + 16, 0.815) + pr * below(c.prizes + 12, 0.705) + en * Math.max(c.cta - 0.548 * H, c.join + 8 - 0.75 * H)];
  }
  /* desktop: standing on the sign, flush with its first letter. Mobile: hovering low in front, as wide as the screen allows */
  placeClock() {
    if (!this.clock || !this.word.face) return; const g = this.clock.group;
    if (!this.mob) {
      this.word.face.geometry.computeBoundingBox(); const b = this.word.face.geometry.boundingBox, k = (b.max.x - b.min.x) / (CLOCK_SPAN + 1) * 0.89;   // it stops short of the white hull
      this.word.group.add(g); g.position.set(b.min.x + k / 2, b.max.y + k * 4.1, 0); g.scale.setScalar(k);
    } else {
      this.act1.add(g); const c = sampleRig(this.shots1, 0, { pivot: new THREE.Vector3(), pos: new THREE.Vector3(), look: new THREE.Vector3() }), cam = this.camera.clone(); cam.clearViewOffset();
      cam.position.copy(c.pos); cam.fov = c.fov; cam.lookAt(c.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      const d = 120, w = 2 * d * Math.tan(c.fov * Math.PI / 360) * cam.aspect, k = w * (this.wide ? 0.44 : 0.84) / CLOCK_SPAN, at = new THREE.Vector3(0, this.clockY ?? -0.725, 0.5).unproject(cam).sub(cam.position).normalize();
      at.multiplyScalar(d / at.dot(cam.getWorldDirection(new THREE.Vector3()))).add(cam.position); g.quaternion.copy(cam.quaternion); g.scale.setScalar(k);
      g.position.copy(at).add(new THREE.Vector3(-CLOCK_SPAN / 2 * k, -3 * k, 0).applyQuaternion(cam.quaternion));
    }
  }
  degrade() {
    if (this.pad.mirror) { this.pad.mirror.visible = false; this.pad.mirror = null; }
    this.renderer.shadowMap.enabled = false; this.key.castShadow = false;
    const pr = Math.max(0.75, this.renderer.getPixelRatio() - 0.25); this.renderer.setPixelRatio(pr); this.post.setSize(innerWidth, innerHeight, pr);
  }
  setScroll(s) { this.s = s; }
  setSmoothing(on) { this.smooth = on; }
  setPointer(x, y) { this.mx = x; this.my = y; }
  project(v, out) { const p = this.v[3].copy(v).project(this.camera); out.x = (p.x + 1) / 2 * innerWidth; out.y = (1 - p.y) / 2 * innerHeight; out.z = p.z; return out; }

  /* where the sun is: setting in the west at launch, under the planet during the night pass, rising in the east in orbit */
  sunAt(s, out) {
    const a = s < T.cut ? -0.12 : s < T.turn + 0.3 ? lerp(0.02, -0.5, ss(rng(s, T.cut + 0.3, T.turn + 0.3))) : 0;
    if (s < T.turn + 0.3) return out.set(0, Math.sin(a), Math.cos(a)).normalize();      // west (+z)
    // orbit: from deep night to the sunrise over the eastern limb (−z), then into day
    const e = lerp(-0.62, -0.12, ss(rng(s, T.plan - 0.2, T.flare + 0.2)));             // elevation vs local horizontal (limb dip ≈ −0.35 at 400 km)
    return out.set(0, Math.sin(e), -Math.cos(e)).normalize();
  }

  update(dt) {
    dt = Math.min(dt, 0.05); this.time += dt; const t = this.time, mob = this.mob;
    const prev = this.sS; this.sS = this.smooth ? this.sS + (this.s - this.sS) * (1 - Math.exp(-dt / 0.07)) : this.s;
    const s = this.sS, v = (s - prev) / Math.max(dt, 1e-3); this.vel = lerp(this.vel, v, 1 - Math.exp(-dt / 0.15)); const vn = clamp(Math.abs(this.vel) / 2.2, 0, 1);
    this.mxs += (this.mx - this.mxs) * (1 - Math.exp(-dt / 0.4)); this.mys += (this.my - this.mys) * (1 - Math.exp(-dt / 0.4));
    const act2 = s >= T.cut; this.act1.visible = !act2; this.act2.visible = act2;
    if (act2 !== this.lastAct) { this.smoke.clear(); this.lastAct = act2; }   // each world keeps its own air
    const F = this.post.final, rk = this.rocket, [V0, V1, V2] = this.v;

    /* ---------- camera ---------- */
    sampleRig(act2 ? this.shots2 : this.shots1, s, this.cam);
    const c = this.cam;
    // the camera stays planted at liftoff and tilts to follow the weight leaving the ground
    if (!act2 && s > T.release) { const u = rng(s, T.release, T.cut), ry = 360 * Math.pow(u, 2.3) + 12; c.look.y = lerp(c.look.y, ry, ss(rng(s, T.release + 0.12, T.release + 0.5)) * 0.8); }
    const hand = 1 - 0.6 * rng(s, 0, 0.6);                                       // the cursor is a hand on the camera, lighter once we move
    const rumble = !act2 ? bump(s, T.ignite, T.release, T.release + 0.3, T.cut) * 0.55 : 0;
    const sx = (Math.sin(t * 31) + Math.sin(t * 57 + 1) * 0.6) * 0.4 * rumble, sy = (Math.sin(t * 37 + 2) + Math.sin(t * 71) * 0.6) * 0.4 * rumble;
    c.pos.x += this.mxs * 2.6 * hand + sx * 0.25; c.pos.y += -this.mys * 1.2 * hand + sy * 0.25;
    const cam = this.camera; cam.position.copy(c.pos); cam.lookAt(c.look); cam.rotateZ(c.roll);
    const dist = cam.position.distanceTo(c.look); cam.near = clamp(dist * 0.006, 0.25, 40); cam.far = 60000;
    const [nx, ny] = this.nudge(s), moved = nx !== this.nx || ny !== this.ny;
    if (moved) { this.nx = nx; this.ny = ny; for (const k of [cam, this.farCam]) { if (nx || ny) k.setViewOffset(innerWidth, this.h, -nx, -ny, innerWidth, this.h); else k.clearViewOffset(); } }
    if (moved || cam.fov !== c.fov || this._n !== cam.near) { cam.fov = c.fov; this._n = cam.near; cam.updateProjectionMatrix(); }

    /* ---------- the vehicle ---------- */
    const ign = ss(rng(s, T.ignite, T.ignite + 0.08)), bIgn = ss(rng(s, T.ignite + 0.04, T.release));
    if (!act2) {
      const u = rng(s, T.release, T.cut);
      rk.root.position.set(Math.sin(u * 2) * u * 2, 360 * Math.pow(u, 2.3), 0);   // heavy, then it goes
      const r0 = Math.max(0, s - T.release); rk.root.rotation.set(Math.sin(r0 * 38) * 0.006 * Math.exp(-r0 * 7), u * 0.18, -u * 0.02 + Math.sin(r0 * 29 + 1) * 0.005 * Math.exp(-r0 * 6));
    } else {
      // gravity turn: the vehicle pitches over until it flies east, along the horizon
      const pitch = ss(rng(s, T.mission + 0.1, T.who - 0.1)) * Math.PI / 2;
      rk.root.position.set(0, 0, 0); // the roll programme: one slow, complete turn about its own axis as it passes over us (it ends exactly as it began)
      const roll = ss2(rng(s, T.seats - 0.2, T.seats + 0.55)) * Math.PI * 2;
      rk.root.rotation.set(-pitch, roll + Math.sin(t * 0.2) * 0.01, Math.sin(t * 0.27) * 0.006);
      const esc = rng(s, T.finale + 0.05, T.flare);
      if (esc > 0) { // the burn into the sunrise: away from us, toward the sun
        const k = Math.pow(esc, 3.2); rk.root.position.set(0, -50 * k, -4200 * k);
      }
    }
    rk.root.visible = !(act2 && s > T.flare + 0.02);
    const sepAt = [T.turn + 0.15, T.who + 0.1, T.plan - 0.15, T.prizes - 0.25];
    sepAt.forEach((a, i) => { const e = act2 ? Math.max(0, (s - a) / 0.5) : 0; rk.setSeparation(i, Math.min(e, 1.7)); if (e > 0.02 && this.lastSep[i] <= 0.02 && this.vel > 0) this.puff(i); this.lastSep[i] = e; });
    const fair = act2 ? ss(rng(s, T.prizes - 0.32, T.prizes + 0.05)) + rng(s, T.prizes + 0.1, T.finale - 0.05) * 1.3 : 0;
    rk.setFairing(fair); if (fair > 0.02 && this.lastFair <= 0.02 && this.vel > 0) this.puff('fairing'); this.lastFair = fair;
    rk.payload.visible = fair > 0.01 || s > T.finale; rk.setPrizeGlow(0.12);

    let core = act2 ? (s > T.finale ? lerp(0.7, 1.3, ss(rng(s, T.finale, T.finale + 0.25))) : 0.62) : ign;
    // overtaking: the engine draws a breath, surges past, and settles
    if (act2) core += bump(s, T.seats - 0.24, T.seats - 0.04, T.seats + 0.2, T.seats + 0.55) * 0.55 - bump(s, T.seats - 0.42, T.seats - 0.3, T.seats - 0.28, T.seats - 0.18) * 0.22;
    core += vn * 0.3 * (act2 ? 1 : ign);          // scroll speed feeds a lit engine only: nothing fires on the pad before ignition
    const glowPre = !act2 ? bump(s, T.dim + 0.32, T.ignite - 0.06, T.ignite, T.ignite + 0.05) * 0.18 : 0;   // the engines warm before they light
    const bThr = [0, 1, 2, 3].map(i => act2 ? Math.max(0, 1 - Math.max(0, (s - sepAt[i]) / 0.5) * 5) * 0.9 : bIgn);
    rk.setThrust(Math.max(core, glowPre), bThr, t);
    const vac = act2 ? ss(rng(s, T.cut + 0.2, T.turn)) : 0;
    const pu = (m, p, len) => { const U = m.material.uniforms; U.uT.value = t; U.uP.value = p; U.uVac.value = vac; U.uLen.value = len; m.visible = p > 0.01; };
    pu(this.plumes.core, clamp(core, 0, 1.4), (act2 ? 60 : 46) * (1 + vn * 0.5) * (s > T.finale ? 1.6 : 1));
    this.plumes.b.forEach((m, i) => pu(m, clamp(bThr[i], 0, 1.3), 30 * (1 + vn * 0.4)));
    this.cone.material.uniforms.uO.value = act2 ? bump(s, T.cut + 0.12, T.cut + 0.22, T.cut + 0.38, T.cut + 0.5) : 0; this.cone.material.uniforms.uT.value = t;

    rk.nozzle('core', V0); this.fire.position.copy(V0).add(V1.set(0, -4, 0));
    this.fire.intensity = (act2 ? 400 : 2600) * clamp(core, 0, 1.4) * (0.92 + 0.08 * Math.sin(t * 37)) + glowPre * 600;
    this.smoke.mat.uniforms.uFire.value.copy(this.fire.position); this.smoke.mat.uniforms.uFireI.value = clamp(core, 0, 1.4) * (act2 ? 0.2 : 1);

    /* ---------- the far world ---------- */
    const sun = this.sunAt(s, this.sunDir);
    const altKm = !act2 ? 0.002 : lerp(3, 400, Math.pow(ss(rng(s, T.cut, T.who)), 1.4));
    const fc = this.farCam; fc.quaternion.copy(cam.quaternion); fc.fov = cam.fov; fc.updateProjectionMatrix();
    fc.position.set(cam.position.x / 1000, R_EARTH + altKm + cam.position.y / 1000, cam.position.z / 1000);
    if (this.planet) {
      const U = this.planet.U; U.uSun.value.copy(sun); U.uCam.value.copy(fc.position); U.uT.value = t;
      this.planet.group.visible = act2; this.planet.setInside(altKm < 95);
      const night = act2 ? 1 - ss(rng(s, T.sunrise - 0.15, T.flare)) : 0;
      U.uExposure.value = lerp(1, 1.5, night * ss(rng(s, T.turn, T.who))) * (mob ? 1 - 0.5 * bump(s, 3.9, 4.08, 4.36, 4.6) : 1);   // phones: the copy lies over the city lights
      const beat = 0.87 * rng(s, T.who + 0.35, T.plan - 0.2);                   // the last call looks at the stars: hold the ground track so later views keep theirs
      const drift = Math.max(0, s - T.cut - beat) * 0.011 + t * 0.00003;               // orbital motion: the surface flows toward us
      this.planet.earth.quaternion.copy(this._dq.setFromAxisAngle(this._ax, drift)).multiply(this.planet.baseQ); this.planet.clouds.quaternion.copy(this.planet.earth.quaternion);
      this.sky.mesh.position.copy(fc.position);
      this.sky.mat.uniforms.uTwilight.value = act2 ? 1 - ss(rng(s, T.cut, T.mission + 0.2)) : 1;
      this.sky.mat.uniforms.uI.value = act2 ? lerp(0.6, 1, ss(rng(s, T.mission, T.who))) * (1 - 0.85 * ss(rng(s, T.flare - 0.3, T.flare + 0.4))) * (1 + 1.8 * bump(s, T.seats - 0.45, T.seats - 0.1, T.seats + 0.25, T.seats + 0.6)) : 0.5;   // eyes adjust to the dark: the stars come up for the last call
    }
    this.sun.mesh.position.copy(fc.position).addScaledVector(sun, 2e5); this.sun.mesh.scale.setScalar(act2 ? 9000 : 0.01); this.sun.mesh.lookAt(fc.position);
    this.sun.mat.uniforms.uI.value = act2 ? lerp(1, 2.2, ss(rng(s, T.flare - 0.2, T.flare))) : 0;

    /* ---------- light follows the story ---------- */
    if (!act2) {
      this.scene.environment = this.env.pad; this.scene.fog.density = mob ? 0.0019 * lerp(Math.min(1, 215 / this.hero.d), 1, rng(s, 0.2, 0.5)) : 0.0019;
      // anticipation without numbers: the floodlights die one bank at a time, then the light comes from below
      const dimK = [0, 1, 2, 3].map(i => { const a0 = T.dim + i * 0.1, k = 1 - ss(rng(s, a0, a0 + 0.08)), stut = s > a0 - 0.05 && s < a0 + 0.04 ? (Math.sin(t * 47 + i * 3) > 0.2 ? 1 : 0.45) : 1; return k * stut; });
      this.pad.flares.forEach((f, i) => { f.material.opacity = 0.85 * dimK[i]; });
      this.pad.beams.forEach((b, i) => { b.m.material.uniforms.uO.value = i < 2 ? dimK[i] : Math.max(0.25, dimK[3]) * (1 - ign * 0.6); if (i >= 2) b.m.rotation.z = Math.sin(t * 0.18 + i * 2) * 0.22; });
      this.key.intensity = 3.2 * (0.25 + 0.75 * (dimK[0] + dimK[1]) / 2) * (1 - ign * 0.4); this.key.position.set(-70, 46, 52); this.key.color.set('#ffe0bd');
      this.hemi.intensity = 0.32; this.hemi.color.set('#5a46b8'); this.hemi.groundColor.set('#07050d');
      this.rim.intensity = 1.4; this.rim.position.set(50, 30, -60);   // back from orbit: its low angle there would glare off the wet pad
      if (this.pad.mirror) this.pad.mirror.material.uniforms.uI.value = 0.5 + clamp(core, 0, 1) * 0.6;
      this.pad.arms.forEach((a, i) => { a.rotation.y = ss(rng(s, T.dim + 0.1 + i * 0.12, T.dim + 0.45 + i * 0.12)) * -1.25; });
      this.word.heat = clamp(core, 0, 1);
      if (this.clock) { cam.updateMatrixWorld(); this.clock.update(dt, rng(s, 0.06, 0.46), cam, mob ? null : this.mx, this.my, this.renderer.domElement.height); }
      this.emitPad(dt, s, core, ign);
    } else {
      this.scene.environment = this.env.space; this.scene.fog.density = lerp(0.0008, 0, rng(s, T.cut, T.mission));
      const day = sat(sun.y * 4 + 1.4);                                                 // how much sun reaches the vehicle
      this.key.position.copy(sun).multiplyScalar(200); this.key.color.set(sun.y < 0.05 ? '#ffb27a' : '#fff2e2');
      this.key.intensity = lerp(0.25, 2.6, ss(rng(s, T.sunrise - 0.1, T.prizes - 0.2))) * (s < T.turn + 0.3 ? 2.2 : 1);
      this.hemi.color.set('#3a3a9a'); this.hemi.groundColor.set(s < T.turn ? '#ff9a6a' : '#1a2a66'); this.hemi.intensity = lerp(0.45, 0.22, ss(rng(s, T.cut, T.who)));
      this.rim.position.set(-40, 10, -90); this.rim.intensity = lerp(1.2, 0.6, day);
      // the cloud deck we burst through, lit by the setting sun, falling away below
      const climb = Math.pow(sat((s - T.cut) / 1.0), 1.4) * 1400;
      this.clouds.forEach((cl, i) => { cl.position.y = 40 + i * 60 - climb * (1 + i * 0.15) - 90; cl.material.uniforms.uT.value = t; cl.material.uniforms.uO.value = 1 - rng(s, T.mission + 0.15, T.turn + 0.1); cl.material.uniforms.uSun.value = 1; cl.visible = cl.material.uniforms.uO.value > 0.01; });
      F.uVeil.value = Math.max(0, ...this.clouds.map(cl => cl.visible ? (1 - clamp(Math.abs(cl.position.y - cam.position.y) / 40, 0, 1)) * cl.material.uniforms.uO.value : 0)) * 0.8;
    }
    if (!act2) F.uVeil.value = 0;

    /* ---------- the lens ---------- */
    F.uT.value = t;
    F.uSmoke.value = act2 ? 1 - ss(rng(s, T.cut, T.cut + 0.14)) : ss(rng(s, T.cut - 0.16, T.cut)) * 1.02;
    F.uFlash.value = bump(s, T.ignite - 0.004, T.ignite + 0.015, T.ignite + 0.02, T.ignite + 0.12) * 0.32 + (act2 ? bump(s, T.flare - 0.04, T.flare, T.flare + 0.01, T.flare + 0.14) * 0.42 : 0);
    F.uFlashCol.value.set(act2 ? '#fff1dc' : '#ffe2c0');
    F.uCA.value = 0.001 + vn * 0.004;
    F.uFocus.value = bump(s, 0.4, 0.55, 0.62, 0.8) * 0.9 + bump(s, 0.8, 0.95, 1.05, 1.2) * 0.35;
    F.uShake.value.set(sx * 0.0008, sy * 0.0008);
    const pa = {}, pb = {}; rk.nozzle('core', V0); this.project(V0, pa); this.project(V0.add(V1.set(0, -30, 0)), pb);
    F.uHeatA.value.set(pa.x / innerWidth, 1 - pa.y / innerHeight); F.uHeatB.value.set(pb.x / innerWidth, 1 - pb.y / innerHeight);
    F.uHeat.value = act2 ? 0.12 * core : clamp(core + glowPre * 2, 0, 1.2);
    // the sun in the lens: anamorphic streak strength + exposure dip as it breaks the limb
    const sp = {}; this.v[3].copy(this.farCam.position).addScaledVector(sun, 2e5).project(this.farCam);
    F.uSunPos.value.set((this.v[3].x + 1) / 2, (this.v[3].y + 1) / 2); F.uSunI.value = act2 && this.v[3].z < 1 ? ss(rng(s, T.sunrise - 0.1, T.flare - 0.1)) * (0.6 + 0.4 * bump(s, T.flare - 0.3, T.flare, T.flare + 0.05, T.end)) : 0;
    this.renderer.toneMappingExposure = act2 ? lerp(1.05, 0.82, ss(rng(s, T.sunrise, T.flare))) : 0.95 * (mob ? 1 - 0.76 * bump(s, 0.74, 1.0, 1.24, 1.42) : 1);   // phones: the statement lies across the white hull, so the light drops for it
    if (this.post.bloom) this.post.bloom.strength = 0.55 + clamp(core, 0, 1.3) * 0.15;

    this.smoke.update(dt, act2 ? -1e9 : GROUND_Y, !act2 && s < T.ignite - 0.2 ? 7 : 1);   // scrolled back before launch: the exhaust clears quickly
    this.post.composer.render(dt);
    this.state = { s, act2, vn };
  }

  /* the pad breathes before launch; at ignition the deluge and the exhaust pour out of the trench */
  emitPad(dt, s, core, ign) {
    const sm = this.smoke, rk = this.rocket, q = this.q === 'low' ? 0.45 : this.q === 'mid' ? 0.7 : 1;
    if (s < T.release + 0.3) {          // boil-off vapour slides down the hull; it thickens as the count runs down
      this.acc.vent += dt * (3 + 6 * ss(rng(s, T.dim, T.ignite))) * q;
      while (this.acc.vent > 1) { this.acc.vent--; const a = Math.random() * Math.PI * 2, y = 22 + Math.random() * 20;
        sm.emit({ x: rk.root.position.x + Math.cos(a) * 2.1, y: rk.root.position.y + y, z: Math.sin(a) * 2.1 + 0.4, vx: Math.cos(a) * 1.1, vy: -2 - Math.random() * 2.2, vz: Math.sin(a) * 1.1 + 0.3, size: 2.2, grow: 2.2, alpha: 0.2, life: 4 + Math.random() * 2, drag: 0.7, lift: -0.3 }); }
    }
    if (s > T.ignite - 0.2 && s < T.ignite + 0.02) {   // igniter sparks under the bells
      this.acc.spark += dt * 40 * q;
      while (this.acc.spark > 1) { this.acc.spark--; sm.emit({ x: (Math.random() - 0.5) * 3, y: -2.2, z: (Math.random() - 0.5) * 3, vx: (Math.random() - 0.5) * 18, vy: -6 - Math.random() * 10, vz: (Math.random() - 0.5) * 18, size: 0.25, grow: 0, alpha: 0.9, life: 0.35 + Math.random() * 0.3, drag: 0.5, lift: -9, heat: 2.5 }); }
    }
    if (s > T.ignite - 0.12 && s < T.release + 0.25) { // the deluge: water turning to steam around the mount
      this.acc.steam += dt * (8 + 50 * ign) * q;
      while (this.acc.steam > 1) { this.acc.steam--; const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 4;
        sm.emit({ x: Math.cos(a) * r, y: GROUND_Y + 1.5, z: Math.sin(a) * r, vx: Math.cos(a) * (4 + 14 * ign), vy: 3 + Math.random() * 6 * (0.3 + ign), vz: Math.sin(a) * (4 + 14 * ign), size: 4 + Math.random() * 3, grow: 5 + 10 * ign, alpha: 0.35 + 0.25 * ign, life: 3 + Math.random() * 3, drag: 0.55, lift: 1.2, heat: 0.4 * ign, exhaust: true }); }
    }
    const blast = core * (1 - rng(s, T.release + 0.45, T.cut));
    if (blast > 0.05) {                 // exhaust deflected along the ground, billowing both ways out of the trench
      this.acc.smoke += dt * 80 * blast * q;
      while (this.acc.smoke > 1) { this.acc.smoke--; const side = Math.random() < 0.5 ? -1 : 1, sp = 20 + Math.random() * 36 * blast, a = (Math.random() - 0.5) * 1.2;
        sm.emit({ x: Math.sin(a) * 3 + side * 4, y: GROUND_Y + 1 + Math.random() * 2, z: -2 + Math.cos(a) * 2, vx: side * sp * Math.cos(a * 0.4), vy: 2 + Math.random() * 7, vz: (Math.random() - 0.35) * sp * 0.8, size: 7 + Math.random() * 7, grow: 10 + Math.random() * 9, alpha: 0.55, life: 6 + Math.random() * 4, drag: 0.55, lift: 1.6, heat: 0.9, exhaust: true }); }
    }
  }
  puff(which) {
    const sm = this.smoke, rk = this.rocket, p = this.v[2], n = this.q === 'low' ? 8 : 16;
    for (let k = 0; k < n; k++) {
      if (which === 'fairing') rk.core.localToWorld(p.set((Math.random() - 0.5) * 4, 45 + Math.random() * 3, (Math.random() - 0.5) * 4));
      else { const b = rk.boosters[which]; rk.core.localToWorld(p.set(b.dir.x * (1.9 + Math.random()), 4 + Math.random() * 24, b.dir.z * (1.9 + Math.random()))); }
      sm.emit({ x: p.x, y: p.y, z: p.z, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, vz: (Math.random() - 0.5) * 6, size: 2.5, grow: 4, alpha: 0.45, life: 2.5 + Math.random() * 1.5, drag: 0.8, lift: 0 });
    }
  }
}
