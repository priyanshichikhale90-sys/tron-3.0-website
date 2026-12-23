/* The TRN-3 launch vehicle: modelled procedurally so every surface is lit,
   reflective and physically separable (boosters, fairing, payload). Units ≈ metres. */
import * as THREE from 'three';
import { hullTextures, carbonTexture, foilTextures } from './textures.js';

const R = 1.85;            // core radius
const RB = 1.05;           // booster radius
const DB = R + RB + 0.1;   // booster offset from the core axis
export const ROCKET = { R, RB, DB, height: 56.2 };

function lathe(pts, seg = 64, phiStart = 0, phiLength = Math.PI * 2) {
  return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg, phiStart, phiLength);
}
function bellProfile(rt, re, len, n = 18) {
  const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([rt + (re - rt) * Math.pow(t, 0.62), -len * t]); } return p;
}
function ogive(r0, y0, len, n = 22, tipR = 0.04) {
  const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([Math.max(tipR * (1 - t), r0 * Math.sqrt(1 - Math.pow(t, 1.9))), y0 + len * Math.pow(t, 0.92)]); } p.push([0, y0 + len + 0.04]); return p;
}

export class Rocket {
  constructor({ envMap } = {}) {
    this.root = new THREE.Group(); this.root.name = 'rocket';
    this.thrust = { core: 0, boosters: [0, 0, 0, 0] };
    const hull = hullTextures({ livery: 'core' });
    const plain = hullTextures({ livery: 'plain', height: 7, w: 512 });
    const carbon = carbonTexture();
    this.hullMat = new THREE.MeshPhysicalMaterial({ map: hull.map, bumpMap: hull.bump, bumpScale: 0.9, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.32, sheen: 0.2, sheenColor: new THREE.Color('#d9d3ff') });
    const plainMat = new THREE.MeshPhysicalMaterial({ map: plain.map, bumpMap: plain.bump, bumpScale: 0.6, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3 });
    const darkMat = new THREE.MeshPhysicalMaterial({ color: '#1a1920', map: carbon, roughness: 0.5, metalness: 0.25, clearcoat: 0.4, clearcoatRoughness: 0.4 });
    const metal = new THREE.MeshStandardMaterial({ color: '#7d766f', metalness: 1, roughness: 0.3 });
    this.bellInner = new THREE.MeshStandardMaterial({ color: '#2a201c', metalness: 0.6, roughness: 0.45, emissive: new THREE.Color('#ff7a2a'), emissiveIntensity: 0, side: THREE.BackSide });
    const fairMat = new THREE.MeshPhysicalMaterial({ color: '#EEEBE5', roughness: 0.36, clearcoat: 0.55, clearcoatRoughness: 0.25, side: THREE.DoubleSide });
    const emberMat = new THREE.MeshPhysicalMaterial({ color: '#E2652A', roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.2, sheen: 0.4, sheenColor: new THREE.Color('#ffb960') });
    this.materials = [this.hullMat, plainMat, darkMat, metal, this.bellInner, fairMat, emberMat];

    const core = new THREE.Group(); this.core = core; this.root.add(core);
    // engine section (dark), stage 1, interstage, stage 2
    core.add(new THREE.Mesh(lathe([[R + 0.14, 0], [R + 0.14, 0.32], [R + 0.02, 1.05], [R, 3.02]], 96), darkMat));
    const s1 = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 31, 128, 1, true), this.hullMat); s1.position.y = 18.5; core.add(s1);
    const inter = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 4, 96, 1, true), darkMat); inter.position.y = 36; core.add(inter);
    const s2 = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 7, 96, 1, true), plainMat); s2.position.y = 41.5; core.add(s2);
    // raceway conduit
    const race = new THREE.Mesh(new THREE.BoxGeometry(0.24, 30.5, 0.2), plainMat); race.position.set(Math.sin(1.05) * (R + 0.08), 18.6, Math.cos(1.05) * (R + 0.08)); race.rotation.y = 1.05; core.add(race);
    // seven engine bells
    const bellGeo = lathe(bellProfile(0.24, 0.6, 1.75), 40);
    const bellPos = [[0, 0]]; for (let i = 0; i < 6; i++) bellPos.push([Math.cos(i / 6 * Math.PI * 2) * 1.12, Math.sin(i / 6 * Math.PI * 2) * 1.12]);
    bellPos.forEach(([bx, bz]) => { const o = new THREE.Mesh(bellGeo, metal), n = new THREE.Mesh(bellGeo, this.bellInner); o.position.set(bx, 0.05, bz); n.position.copy(o.position); core.add(o, n); });

    // fairing: two halves hinged at the base so they can peel open
    const fp = [[R, 44.98], [2.08, 45.2], [2.08, 49.4], ...ogive(2.08, 49.4, 6.8).slice(1)];
    this.fairing = [0, 1].map(k => {
      const hinge = new THREE.Group(); hinge.position.set(k ? 2.08 : -2.08, 45, 0);
      const m = new THREE.Mesh(lathe(fp, 64, k ? 0 : Math.PI, Math.PI), fairMat); m.position.set(k ? -2.08 : 2.08, -45, 0);
      hinge.add(m); core.add(hinge); return hinge;
    });
    // ember tip cap on the fairing
    const tip = new THREE.Mesh(lathe(ogive(0.62, 55.0, 1.25), 48), emberMat); core.add(tip); this.tip = tip;
    // seam band at the fairing base
    const band = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.5, 96, 1, true), darkMat); band.position.y = 45.25; core.add(band);

    // payload (hidden until the fairing opens): gold-foil bus, radiator, glowing core
    const foil = foilTextures(); foil.map.repeat.set(2, 2); foil.bump.repeat.set(2, 2);
    const foilMat = new THREE.MeshPhysicalMaterial({ map: foil.map, bumpMap: foil.bump, bumpScale: 1.2, metalness: 1, roughness: 0.38, clearcoat: 0.3, envMapIntensity: 0.7 });
    this.payload = new THREE.Group(); this.payload.position.y = 46; core.add(this.payload);
    const bus = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 3.4, 8), foilMat); bus.position.y = 1.9; this.payload.add(bus);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.18, 8), darkMat); top.position.y = 3.68; this.payload.add(top);
    this.prizeMat = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: new THREE.Color('#ffb960'), emissiveIntensity: 0.4, roughness: 0.25, metalness: 0.4 });
        const orb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 16), this.prizeMat); orb.position.set(-0.6, 3.95, -0.4); this.payload.add(orb); this.orb = orb;
    // folded solar arrays and a dish: it reads as a spacecraft, not a lamp
    const cell = new THREE.MeshPhysicalMaterial({ color: '#1b1f4a', metalness: 0.6, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 });
    [-1, 1].forEach(sd => { const pnl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.9, 1.5), cell); pnl.position.set(sd * 1.38, 1.9, 0); this.payload.add(pnl); });
    const dish = new THREE.Mesh(lathe([[0.02, 0], [0.5, 0.12], [0.85, 0.34]], 32), plainMat); dish.position.set(0, 3.8, 0.9); dish.rotation.x = 0.9; this.payload.add(dish);
    const adapter = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.6, 0.6, 32), metal); adapter.position.y = 0.3; this.payload.add(adapter);

    // four boosters, each numbered for the part of the brief it carries
    this.boosters = [];
    const dirs = [[-1, 0], [1, 0], [0, 1], [0, -1]];
    const bBell = lathe(bellProfile(0.26, 0.66, 1.9), 40);
    dirs.forEach(([dx, dz], i) => {
      const tex = hullTextures({ livery: 'booster', index: i, height: 25.8, circ: Math.PI * 2 * RB, w: 512 });
      const mat = new THREE.MeshPhysicalMaterial({ map: tex.map, bumpMap: tex.bump, bumpScale: 0.8, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.32 });
      this.materials.push(mat);
      const pivot = new THREE.Group(); pivot.position.set(dx * DB, 0, dz * DB);
      const g = new THREE.Group(); pivot.add(g);
      g.add(new THREE.Mesh(lathe([[RB + 0.12, 0], [RB + 0.12, 0.3], [RB, 1.2]], 64), darkMat));
      const body = new THREE.Mesh(new THREE.CylinderGeometry(RB, RB, 25.8, 96, 1, true), mat); body.position.y = 14.1; g.add(body);
      g.add(new THREE.Mesh(lathe(ogive(RB, 27, 4.6), 64), emberMat));
      const ob = new THREE.Mesh(bBell, metal), ib = new THREE.Mesh(bBell, this.bellInner); ob.position.y = ib.position.y = 0.05; g.add(ob, ib);
      // struts to the core
      [4.2, 25.5].forEach(sy => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.5), darkMat); st.position.set(-dx * (RB + 0.05), sy, -dz * (RB + 0.05)); g.add(st); });
      // face the decal outward-ish toward camera side
      body.rotation.y = 0;
      this.root.add(pivot);
      this.boosters.push({ pivot, g, dir: new THREE.Vector3(dx, 0, dz), sep: 0 });
    });

    this.root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this._v = new THREE.Vector3();
  }

  /* booster i: s = 0 attached … 1 well clear (relative to the core, which is still accelerating) */
  setSeparation(i, s) {
    const b = this.boosters[i]; if (b.sep === s) return; b.sep = s;
    const out = 0.9 * s + 7 * s * s, drop = 30 * s * s, side = b.dir;
    b.g.position.set(side.x * out, -drop, side.z * out);
    b.g.rotation.set(side.z * 0.55 * Math.pow(s, 1.4), s * 0.6, -side.x * 0.55 * Math.pow(s, 1.4));
    b.pivot.visible = s < 1.6;
  }
  /* fairing: 0 closed … 1 open and drifting away */
  setFairing(f) {
    // 0 closed → 1 open → beyond: the halves tumble away behind the stage and leave the frame
    const a = Math.pow(Math.min(f, 1), 1.3), e = Math.max(0, f - 1);
    this.fairing[0].rotation.z = a * 1.35 + e * 1.6; this.fairing[1].rotation.z = -(a * 1.35 + e * 1.6);
    this.fairing[0].rotation.x = this.fairing[1].rotation.x = e * 0.9;
    this.fairing[0].position.x = -2.08 - a * 7 - e * 26; this.fairing[1].position.x = 2.08 + a * 7 + e * 26;
    this.fairing[0].position.y = this.fairing[1].position.y = 45 - a * 6 - e * e * 90;
    this.fairing.forEach(h => { h.visible = f < 2.2; }); this.tip.visible = f < 0.02;
  }
  setThrust(core, boosters, t) {
    this.thrust.core = core; this.thrust.boosters = boosters;
    const flick = 1 + 0.06 * Math.sin(t * 43) + 0.04 * Math.sin(t * 71);
    this.bellInner.emissiveIntensity = Math.min(6, 4.5 * Math.max(core, ...boosters) * flick);
  }
  setPrizeGlow(v) { this.prizeMat.emissiveIntensity = v; }
  /* nozzle exits in world space for plumes, lights and smoke */
  nozzle(which, target) {
    if (which === 'core') return this.core.localToWorld(target.set(0, -1.75, 0));
    const b = this.boosters[which]; return b.g.localToWorld(target.set(0, -1.9, 0));
  }
  boosterVisible(i) { return this.boosters[i].pivot.visible && this.boosters[i].sep < 0.15; }
}
