/* Fire, smoke, vapour and cloud. */
import * as THREE from 'three';
import { smokeTexture } from './textures.js';

/* ---------- exhaust plume: procedural, physically inspired ----------
   Sea level: tight, bright, with shock diamonds. Vacuum: blooms wide and turns translucent violet. */
export function makePlume({ radius = 0.6, length = 18, core = true } = {}) {
  const geo = new THREE.CylinderGeometry(1, 1, 1, 48, 64, true); geo.translate(0, -0.5, 0);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    uniforms: { uT: { value: 0 }, uP: { value: 0 }, uLen: { value: length }, uR: { value: radius }, uVac: { value: 0 }, uSeed: { value: Math.random() * 10 } },
    vertexShader: `uniform float uLen, uR, uVac, uP, uT, uSeed; varying float vY; varying vec3 vN, vV;
      void main(){ float t = -position.y; vY = t;
        float spread = mix(1. + 1.1*pow(t,.85), 1. + 3.6*pow(t,.6), uVac);
        float wob = 1. + .06*sin(t*24. - uT*40. + uSeed) * uP;
        vec3 p = vec3(position.x * uR * spread * wob, -t * uLen * (0.35 + 0.65*uP) * mix(1., 1.6, uVac), position.z * uR * spread * wob);
        vec4 mv = modelViewMatrix * vec4(p,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix * vec3(position.x, 0., position.z));
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uT, uP, uVac, uSeed; varying float vY; varying vec3 vN, vV;
      float h(float n){ return fract(sin(n)*43758.5453); }
      float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h(i),h(i+1.),f); }
      void main(){
        float facing = abs(dot(vN, vV)); float body = pow(facing, mix(1.6, .8, uVac));
        float t = vY; float flick = .75 + .25*n1(t*14. - uT*38. + uSeed) + .15*n1(t*31. - uT*61.);
        float diamonds = pow(max(0., sin(t*34.)), 10.) * (1.-smoothstep(.08,.5,t)) * (1.-uVac);
        float fade = (1.-smoothstep(.0, 1., t)) * smoothstep(0.,.025,t);
        vec3 hot = vec3(1.,.97,.88), amber = vec3(1.,.62,.24), ember = vec3(.85,.22,.06), vac = vec3(.55,.42,1.);
        vec3 c = mix(hot, amber, smoothstep(.02,.22,t)); c = mix(c, ember, smoothstep(.25,.75,t)); c = mix(c, vac, uVac*smoothstep(.0,.4,t));
        float I = (body * flick * fade + diamonds*.9) * uP * mix(1.6, .16, uVac);
        gl_FragColor = vec4(c * I * 1.25, I); }`
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 5;
  return m;
}

/* ---------- smoke / vapour: instanced soft billboards lit by the engines ---------- */
export class Smoke {
  constructor(max = 320) {
    this.max = max; this.n = 0; this.p = [];
    const geo = new THREE.PlaneGeometry(1, 1);
    const ig = new THREE.InstancedBufferGeometry(); ig.index = geo.index; ig.attributes.position = geo.attributes.position; ig.attributes.uv = geo.attributes.uv;
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aSz = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); // size, alpha, rot, heat
    ig.setAttribute('iPos', this.aPos); ig.setAttribute('iSz', this.aSz); ig.instanceCount = 0;
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
      uniforms: { uTex: { value: smokeTexture() }, uFire: { value: new THREE.Vector3() }, uFireI: { value: 0 }, uAmb: { value: new THREE.Color('#6a6182') }, uKey: { value: new THREE.Color('#e6d6c6') } },
      vertexShader: `attribute vec3 iPos; attribute vec4 iSz; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ vUv = uv; vA = iSz.y; vHeat = iSz.w; float c = cos(iSz.z), s = sin(iSz.z);
          vec2 q = mat2(c,-s,s,c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iPos,1.); mv.xy += q; vW = iPos; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D uTex; uniform vec3 uFire, uAmb, uKey; uniform float uFireI; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ float a = texture2D(uTex, vUv).a * vA; if (a < .003) discard;
          float d = length(vW - uFire); float fire = uFireI / (1. + d*d*.0025);
          vec3 col = uAmb * .9 + uKey * .35 + vec3(1.,.46,.16) * (fire * .9 + vHeat * .9);
          gl_FragColor = vec4(col, a); }` });
    this.mesh = new THREE.Mesh(ig, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; this.geo = ig;
  }
  emit(o) { if (this.p.length >= this.max) this.p.shift(); this.p.push(Object.assign({ t: 0, r: Math.random(), rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.4, heat: 0, drag: 0.6, lift: 0.4 }, o)); }
  update(dt, ground = -1e9, clear = 1) {
    const P = this.aPos.array, S = this.aSz.array, live = []; this.time = (this.time || 0) + dt; const T = this.time;
    for (const p of this.p) {
      p.t += p.exhaust ? dt * clear : dt; if (p.t > p.life) continue; live.push(p);
      // turbulence: a cheap divergence-free-ish swirl so plumes roll and curl instead of drifting in straight lines
      const sw = p.size * 0.22; p.vx += Math.sin(p.y * 0.07 + T * 0.9 + p.r * 3) * sw * dt; p.vz += Math.cos(p.x * 0.06 + T * 0.7 + p.r * 5) * sw * dt; p.vy += Math.sin(p.x * 0.05 + p.z * 0.05 + T * 0.6) * sw * 0.4 * dt;
      const k = Math.pow(p.drag, dt); p.vx *= k; p.vy = p.vy * k + p.lift * dt; p.vz *= k;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < ground + p.size * 0.25) { p.y = ground + p.size * 0.25; p.vy = Math.abs(p.vy) * 0.2; }
      p.size += p.grow * dt; p.rot += p.spin * dt; p.heat *= Math.pow(0.25, dt);
    }
    this.p = live;
    live.forEach((p, i) => { const q = p.t / p.life, a = p.alpha * Math.min(1, q * 5) * Math.pow(1 - q, 1.5); P[i * 3] = p.x; P[i * 3 + 1] = p.y; P[i * 3 + 2] = p.z; S[i * 4] = p.size; S[i * 4 + 1] = a; S[i * 4 + 2] = p.rot; S[i * 4 + 3] = p.heat; });
    this.geo.instanceCount = live.length; this.aPos.needsUpdate = this.aSz.needsUpdate = true;
  }
  clear() { this.p = []; this.geo.instanceCount = 0; }
}

/* ---------- cloud decks we climb through ---------- */
export function makeCloudLayer(size = 2600, seed = 0, tint = '#c8b8f0') {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uT: { value: 0 }, uSeed: { value: seed }, uTint: { value: new THREE.Color(tint) }, uO: { value: 1 }, uSun: { value: 0.6 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec2 vUv; varying vec3 vW; uniform float uT, uSeed, uO, uSun; uniform vec3 uTint;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n(p); p=p*2.02+vec2(1.7,9.2); a*=.5; } return s; }
      void main(){ vec2 p = vW.xz * .0028 + uSeed; float c = fb(p + vec2(uT*.004, 0.));
        float d = smoothstep(.42, .78, c); float edge = 1. - smoothstep(.35, .5, length(vUv-.5));
        vec3 col = mix(uTint*.35, uTint*1.15, smoothstep(.45,.95,c) * uSun);
        gl_FragColor = vec4(col, d * edge * uO); }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 1, 1), mat); m.rotation.x = -Math.PI / 2; m.renderOrder = 3;
  return m;
}

/* ---------- max-Q: the vapour collar that forms around the vehicle at transonic speed ---------- */
export function makeVaporCone() {
  const geo = new THREE.CylinderGeometry(2.2, 5.5, 9, 64, 8, true);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uO: { value: 0 }, uT: { value: 0 } },
    vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vY = position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }',
    fragmentShader: `varying vec3 vN, vV; varying float vY; uniform float uO, uT; void main(){
      float rim = pow(1.-abs(dot(vN,vV)), 1.6); float band = smoothstep(-4.5,-1.5,vY) * (1.-smoothstep(1.,4.5,vY));
      float n = .6 + .4*sin(vY*3. + uT*30.);
      gl_FragColor = vec4(vec3(.92,.9,1.), rim * band * n * uO * .85); }` });
  return new THREE.Mesh(geo, mat);
}
