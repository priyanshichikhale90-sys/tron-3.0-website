/* The world around the rocket: pad, tower, floodlights, sky, Earth, the destination planet,
   the orbit that carries the flight plan, and the reflection environments that light it all. */
import * as THREE from 'three';
import { padTextures, flareTexture } from './textures.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { label3D } from './type3d.js';

export const GROUND_Y = -7.2;

const NOISE = `
float hash3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise(p); p*=2.03; a*=.5; } return s; }`;

/* ---------- reflection environments (art-directed softboxes, not a stock HDRI) ---------- */
export function makeEnvMaps(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const build = (kind) => {
    const sc = new THREE.Scene();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { k: { value: kind === 'pad' ? 0 : 1 } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 p; uniform float k; void main(){ float h = normalize(p).y;
        vec3 pad = mix(vec3(.05,.035,.12), vec3(.12,.07,.32), smoothstep(-.2,.15,h)); pad = mix(pad, vec3(.02,.015,.05), smoothstep(.2,1.,h));
        vec3 sp = mix(vec3(.10,.07,.30), vec3(0.), smoothstep(-.5,.2,h));
        gl_FragColor = vec4(mix(pad, sp, k), 1.); }` }));
    sc.add(dome);
    const box = (w, h, x, y, z, col, I) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(I), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
    if (kind === 'pad') {
      box(16, 6, -22, 8, 30, '#ffe1bd', 7);       // floodlight bank, front-left: the long warm specular
      box(10, 3, 30, 4, 18, '#ffd2a0', 4);         // second bank, front-right
      box(3, 40, 34, 10, -26, '#8c6dff', 3);       // violet rim strip, back-right
      box(60, 4, 0, -6, 0, '#ff8a3c', 0.25);       // warm ground bounce
    } else {
      box(10, 10, 40, 12, 10, '#fff4e6', 6);       // the sun
      box(80, 10, 0, -30, 0, '#5b3fd6', 1.2);      // earthshine from below
    }
    return pm.fromScene(sc, 0.03).texture;
  };
  const env = { pad: build('pad'), space: build('space') };
  pm.dispose(); return env;
}

/* ---------- sky: twilight on the ground → black at orbit, driven by altitude ---------- */
export function makeSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uAlt: { value: 0 }, uTime: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vDir; uniform float uAlt, uTime;
      void main(){ float h = vDir.y;
        vec3 zen = vec3(.006,.005,.022), mid = vec3(.035,.02,.11), hor = vec3(.22,.08,.40), band = vec3(.95,.42,.22);
        vec3 g = mix(hor, mid, smoothstep(0.,.22,h)); g = mix(g, zen, smoothstep(.18,.85,h));
        g += band * exp(-abs(h+.012)*55.) * .35;                       // last light on the horizon
        g = mix(g, hor*.42, smoothstep(0.,-.04,h)); g = mix(g, vec3(.02,.014,.045), smoothstep(-.03,-.3,h));
        vec3 s = vec3(.0015,.001,.006);                                  // space
        vec3 col = mix(g, s, smoothstep(0.,1.,uAlt));
        gl_FragColor = vec4(col, 1.); }`
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), mat); m.frustumCulled = false; m.renderOrder = -10; m.scale.setScalar(9000);
  return m;
}

export function makeStars(n = 4000) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); pos.set([r * Math.cos(a) * 8000, u * 8000, r * Math.sin(a) * 8000], i * 3); seed[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uO: { value: 0 }, uT: { value: 0 }, uWarp: { value: 0 }, uPx: { value: 1 } },
    vertexShader: `attribute float seed; varying float vS; uniform float uT, uPx; void main(){ vS = seed; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (seed > .97 ? 2.6 : seed > .8 ? 1.7 : 1.1) * uPx; }`,
    fragmentShader: `varying float vS; uniform float uO, uT; void main(){ vec2 c = gl_PointCoord-.5; float d = 1.-smoothstep(.2,.5,length(c));
      float tw = .75 + .25*sin(uT*(1.+vS*3.)+vS*60.); vec3 col = vS > .92 ? vec3(1.,.86,.68) : vS > .6 ? vec3(.86,.82,1.) : vec3(1.); gl_FragColor = vec4(col*d*tw*uO, d*uO); }` });
  const p = new THREE.Points(g, mat); p.frustumCulled = false; p.renderOrder = -9;
  // warp streaks for the finale: each star as a short line that stretches with speed
  const lp = new Float32Array(n * 6), la = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { lp.set([pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], i * 6); la[i * 2] = 0; la[i * 2 + 1] = 1; }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lg.setAttribute('tail', new THREE.BufferAttribute(la, 1));
  const lmat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uWarp: { value: 0 }, uDir: { value: new THREE.Vector3(0, 1, 0) } },
    vertexShader: `attribute float tail; uniform float uWarp; uniform vec3 uDir; varying float vT; void main(){ vT = tail; vec3 p = position - uDir * tail * uWarp * 1400.; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform float uWarp; varying float vT; void main(){ gl_FragColor = vec4(vec3(.92,.88,1.) * (1.-vT) * min(1., uWarp*1.6), 1.); }` });
  const lines = new THREE.LineSegments(lg, lmat); lines.frustumCulled = false; lines.renderOrder = -8;
  return { points: p, lines };
}

/* ---------- the launch complex ---------- */
export function makePad(opts = {}) {
  const g = new THREE.Group(); g.name = 'pad';
  const tex = padTextures();
  const padMat = new THREE.MeshStandardMaterial({ map: tex.map, roughnessMap: tex.rough, roughness: 1, metalness: 0.05, envMapIntensity: 1.4 });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), padMat); pad.rotation.x = -Math.PI / 2; pad.position.y = GROUND_Y; g.add(pad);
  const far = new THREE.Mesh(new THREE.CircleGeometry(3000, 64), new THREE.MeshStandardMaterial({ color: '#0d0b16', roughness: 0.85, metalness: 0 })); far.rotation.x = -Math.PI / 2; far.position.y = GROUND_Y - 0.05; g.add(far);

  const steel = new THREE.MeshStandardMaterial({ color: '#2b2935', roughness: 0.55, metalness: 0.75 });
  const dark = new THREE.MeshStandardMaterial({ color: '#121118', roughness: 0.7, metalness: 0.4 });
  // launch mount: a heavy frame with an opening over the flame trench
  const mount = new THREE.Group();
  [[0, -4.2, 13, 2.2], [0, 4.2, 13, 2.2]].forEach(([x, z, w, d]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), dark); b.position.set(x, -2.6, z); mount.add(b); });
  [[-5.4, 0], [5.4, 0]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 6.2), dark); b.position.set(x, -2.6, z); mount.add(b); });
  [[-5.5, -4.3], [5.5, -4.3], [-5.5, 4.3], [5.5, 4.3]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4, 1.6), dark); p.position.set(x, -5.2, z); mount.add(p); });
  g.add(mount);
  const trench = new THREE.Mesh(new THREE.PlaneGeometry(8, 40), new THREE.MeshBasicMaterial({ color: '#050407' })); trench.rotation.x = -Math.PI / 2; trench.position.set(0, GROUND_Y + 0.02, -12); g.add(trench);

  // the tower: a real lattice, instanced
  const tower = new THREE.Group(); tower.position.set(10.5, GROUND_Y, -3.5);
  const H = 72, S = 4.6, struts = [];
  const add = (a, b, w = 0.22) => struts.push([a, b, w]);
  const c = [[-S / 2, -S / 2], [S / 2, -S / 2], [S / 2, S / 2], [-S / 2, S / 2]];
  c.forEach(([x, z]) => add(new THREE.Vector3(x, 0, z), new THREE.Vector3(x, H, z), 0.34));
  for (let y = 0; y < H; y += 3.2) for (let i = 0; i < 4; i++) { const [x1, z1] = c[i], [x2, z2] = c[(i + 1) % 4]; add(new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y, z2)); add(new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y + 3.2, z2), 0.14); }
  const beamGeo = new THREE.BoxGeometry(1, 1, 1);
  const im = new THREE.InstancedMesh(beamGeo, steel, struts.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  struts.forEach(([a, b, w], i) => { const d = b.clone().sub(a), len = d.length(); q.setFromUnitVectors(up, d.normalize()); m4.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(w, len, w)); im.setMatrixAt(i, m4); });
  tower.add(im);
  // aviation lights + deck lights (bloom picks these up)
  const lightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc46b').multiplyScalar(6), toneMapped: false });
  const redMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4d3a').multiplyScalar(8), toneMapped: false });
  for (let y = 6; y < H; y += 9.6) [[-S / 2 - 0.2, S / 2 + 0.2], [S / 2 + 0.2, S / 2 + 0.2]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.18), lightMat); l.position.set(x, y, z); tower.add(l); });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), redMat); beacon.position.set(0, H + 0.6, 0); tower.add(beacon);
  // neon TRON 3.0, running up the tower face like the original sign
  const sign = label3D('TRON 3.0', { size: 4.6, color: '#efe7ff', anchorX: 'center' });
  sign.material.color = new THREE.Color('#efe7ff').multiplyScalar(2.6); sign.rotation.z = Math.PI / 2; sign.position.set(-S / 2 - 0.6, 40, S / 2 + 0.5); sign.rotation.y = -0.35;
  tower.add(sign);
  g.add(tower);

  // service arms: they swing clear before ignition
  const arms = [];
  [[38.5, 6.2], [52.5, 4.4]].forEach(([y, len]) => {
    const pivot = new THREE.Group(); pivot.position.set(10.5 - S / 2, GROUND_Y + y, -3.5);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(len, 1.1, 1.6), steel); arm.position.x = -len / 2; pivot.add(arm);
    const light = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.15), lightMat); light.position.set(-len + 0.4, -0.6, 0.82); pivot.add(light);
    g.add(pivot); arms.push(pivot);
  });

  // floodlight masts: they are the story behind the key light
  const flare = flareTexture(); const flares = [];
  [[-46, -40], [48, -36], [-70, -80], [76, -74]].forEach(([x, z], i) => {
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.6, 24, 0.6), dark); mast.position.set(x, GROUND_Y + 12, z); g.add(mast);
    const bank = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1dc').multiplyScalar(5), toneMapped: false }));
    bank.position.set(x, GROUND_Y + 24.5, z); bank.lookAt(0, 20, 0); g.add(bank);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flare, color: '#ffe8cc', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }));
    sp.position.copy(bank.position); sp.scale.setScalar(i < 2 ? 5 : 3.5); g.add(sp); flares.push(sp);
  });
  // a distant coastline of lights gives the pad scale and the horizon a place to rest
  const n = 900, lp = new Float32Array(n * 3), lc = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = -0.9 + Math.random() * 3.6 + Math.PI * 0.5, r = 1300 + Math.random() * 500; lp.set([Math.cos(a) * r, GROUND_Y + 0.5 + Math.random() * (Math.random() < 0.08 ? 14 : 2), -Math.sin(a) * r], i * 3);
    const warm = Math.random() < 0.7; lc.set(warm ? [1, 0.72, 0.42] : [0.75, 0.7, 1], i * 3); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lg.setAttribute('color', new THREE.BufferAttribute(lc, 3));
  const shore = new THREE.Points(lg, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  g.add(shore);
  pad.receiveShadow = true;

  // light beams: floodlights raking the vehicle, two xenon searchlights sweeping the sky
  const beamMat = (col, I) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { uC: { value: new THREE.Color(col) }, uI: { value: I }, uO: { value: 1 } },
    vertexShader: 'varying float vY; varying vec3 vN, vV; void main(){ vY = -position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 uC; uniform float uI, uO; varying float vY; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(vN,vV)), 2.2); float l = smoothstep(0.,.05,vY) * (1.-smoothstep(.15,1.,vY)); float a = f*l*uI*uO; gl_FragColor = vec4(uC*a, a); }' });
  const beams = [];
  const beam = (from, to, r, col, I) => { const len = from.distanceTo(to); const geo = new THREE.CylinderGeometry(0.4, r, 1, 40, 1, true); geo.translate(0, -0.5, 0);
    const m = new THREE.Mesh(geo, beamMat(col, I)); m.position.copy(from); m.scale.set(1, len, 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), to.clone().sub(from).normalize()); m.renderOrder = 4; g.add(m); const o = { m, from: from.clone(), len }; beams.push(o); return o; };
  [[-46, -40], [48, -36]].forEach(([x, z]) => beam(new THREE.Vector3(x, GROUND_Y + 24.5, z), new THREE.Vector3(0, 26, 0), 9, '#ffe2c2', 0.14));
  const search = [beam(new THREE.Vector3(-60, GROUND_Y + 1, -40), new THREE.Vector3(-20, 400, -120), 26, '#cfc4ff', 0.16), beam(new THREE.Vector3(70, GROUND_Y + 1, -30), new THREE.Vector3(30, 420, -140), 26, '#cfc4ff', 0.16)];

  // the wet pad mirrors the vehicle (and, later, the fire)
  let mirror = null;
  if (opts.reflect) {
    mirror = new Reflector(new THREE.PlaneGeometry(120, 120), { textureWidth: opts.reflect, textureHeight: opts.reflect, clipBias: 0.003,
      shader: { name: 'WetPad', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, tMask: { value: tex.rough }, uI: { value: 0.55 } },
        vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUvR; varying vec2 vUv; void main(){ vUv = uv; vUvR = textureMatrix*vec4(position,1.); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `uniform sampler2D tDiffuse, tMask; uniform float uI; varying vec4 vUvR; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
          void main(){ float m = 1. - texture2D(tMask, vUv).r; m = smoothstep(.35,.85,m);
            vec4 uvr = vUvR; uvr.xy += (vec2(h(floor(vUv*900.)), h(floor(vUv*900.)+3.)) - .5) * 1.4;
            vec3 r = texture2DProj(tDiffuse, uvr).rgb; float edge = 1. - smoothstep(.35,.5,length(vUv-.5));
            gl_FragColor = vec4(r * uI * (0.25 + m*.75) * edge, 1.); }` } });
    mirror.material.transparent = true; mirror.material.blending = THREE.AdditiveBlending; mirror.material.depthWrite = false;
    mirror.rotation.x = -Math.PI / 2; mirror.position.y = GROUND_Y + 0.03; g.add(mirror);
  }
  return { group: g, arms, sign, tower, padMat, flares, beams, search, mirror };
}

/* ---------- Earth: procedural, art-directed to the brand (indigo oceans, amber cities) ---------- */
export function makeEarth(R = 1200) {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    uniforms: { uSun: { value: new THREE.Vector3(0.95, 0.25, 0.15).normalize() }, uT: { value: 0 } },
    vertexShader: 'varying vec3 vN, vP; void main(){ vN = normalize(normalMatrix*normal); vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: NOISE + `
      varying vec3 vN, vP; uniform vec3 uSun; uniform float uT;
      void main(){
        vec3 p = vP * 3.2; float land = smoothstep(.52,.56, fbm(p + vec3(4.1,1.7,2.3)));
        float cloud = smoothstep(.55,.85, fbm(vP*6.0 + vec3(uT*.01,0.,0.))) * .8;
        vec3 ocean = vec3(.012,.012,.06), ground = vec3(.06,.04,.11);
        vec3 col = mix(ocean, ground, land);
        float sunL = dot(normalize(vP), uSun);
        float day = smoothstep(-.12,.35,sunL);
        col = mix(col*.25, col*1.25 + vec3(.03,.02,.07), day);
        col = mix(col, vec3(.72,.68,.9)*(.12+day*.55), cloud*(.3+day*.45));
        float city = land * step(.68, fbm(vP*42.)) * (1.-day) * (1.-cloud);
        col += vec3(1.,.62,.25) * city * 1.6;                       // amber cities on the night side
        float fres = pow(1.-max(dot(vN, vec3(0,0,1)),0.), 3.);
        col += vec3(.42,.25,1.) * fres * (.18 + .4*day);
        gl_FragColor = vec4(col,1.); }`
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), mat); g.add(earth);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.03, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'varying vec3 vN, vV; void main(){ float f = 1. - max(dot(vN, vV), 0.); float i = pow(f, 5.) * 1.6; gl_FragColor = vec4(vec3(.45,.28,1.)*i, i); }' }));
  g.add(atm);
  return { group: g, mat, R };
}

/* ---------- the destination: a dark world with a violet-gold rim (the original ending, reborn) ---------- */
export function makePlanet(R = 900) {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({ uniforms: { uLight: { value: new THREE.Vector3(0, 0.35, -1).normalize() } },
    vertexShader: 'varying vec3 vN, vP; void main(){ vN = normalize(normalMatrix*normal); vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: NOISE + `varying vec3 vN, vP; uniform vec3 uLight; void main(){
      float rim = pow(1.-max(dot(vN, vec3(0,0,1)),0.), 2.5);
      float n = fbm(normalize(vP)*5.);
      vec3 col = vec3(.02,.015,.05) + vec3(.05,.03,.1) * n;
      col += mix(vec3(.55,.3,1.), vec3(1.,.62,.32), smoothstep(.55,1.,rim)) * rim * 1.4;
      gl_FragColor = vec4(col,1.); }` });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), mat));
  const halo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.08, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vN; void main(){ float d = dot(vN, vec3(0,0,1)); float i = pow(max(0., .82 + d), 0.) * pow(max(0., -d + .05), 1.) ; i = pow(clamp(1.-abs(d+.0)*1.15,0.,1.), 6.) * 2.2; vec3 c = mix(vec3(.55,.3,1.), vec3(1.,.66,.36), .35); gl_FragColor = vec4(c*i, i); }' }));
  g.add(halo);
  return { group: g, R };
}

/* ---------- the trajectory that carries the flight plan ---------- */
export function makeOrbit(radius) {
  const g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 512; i++) { const a = i / 512 * Math.PI * 2; pts.push(new THREE.Vector3(Math.sin(a) * radius, Math.cos(a) * radius, 0)); }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const prog = new Float32Array(pts.length); for (let i = 0; i < pts.length; i++) prog[i] = i / (pts.length - 1); geo.setAttribute('prog', new THREE.BufferAttribute(prog, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uDraw: { value: 0 }, uHere: { value: 0 }, uO: { value: 0 } },
    vertexShader: 'attribute float prog; varying float vP; void main(){ vP = prog; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying float vP; uniform float uDraw, uHere, uO; void main(){ if (vP > uDraw) discard;
      float done = step(vP, uHere); float dash = step(.5, fract(vP*260.));
      vec3 c = mix(vec3(.75,.7,1.), vec3(1.,.77,.42), done);
      float a = (done > .5 ? .95 : .45*dash) * uO; gl_FragColor = vec4(c*a, a); }` });
  const curve = new THREE.CatmullRomCurve3(pts.slice(0, 512), true);
  const tube = new THREE.TubeGeometry(curve, 720, 0.0026, 8, true);
  const tp = new Float32Array(tube.attributes.position.count); const segs = 721, rad = 9;
  for (let i = 0; i < segs; i++) for (let j = 0; j < rad; j++) { const k = i * rad + j; if (k < tp.length) tp[k] = i / (segs - 1); }
  tube.setAttribute('prog', new THREE.BufferAttribute(tp, 1));
  const line = new THREE.Mesh(tube, mat); g.add(line);
  return { group: g, mat, radius, pointAt: (f, out) => out.set(Math.sin(f * Math.PI * 2) * radius, Math.cos(f * Math.PI * 2) * radius, 0) };
}
