/* Cinematic finish: bloom → tone map → heat shimmer, smoke & cloud veils, lens, grain. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const FinalShader = {
  uniforms: {
    tDiffuse: { value: null }, uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
    uGrain: { value: 0.05 }, uVig: { value: 0.85 }, uCA: { value: 0.0015 },
    uHeat: { value: 0 }, uHeatA: { value: new THREE.Vector2(0.5, 0.5) }, uHeatB: { value: new THREE.Vector2(0.5, 0.1) },
    uSmoke: { value: 0 }, uSmokeCol: { value: new THREE.Color('#a69cbc') }, uVeil: { value: 0 }, uFlash: { value: 0 }, uFlashCol: { value: new THREE.Color('#fff1d8') },
    uFocus: { value: 0 }, uShake: { value: new THREE.Vector2() }, uSunPos: { value: new THREE.Vector2(.5, .5) }, uSunI: { value: 0 }
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uGrain, uVig, uCA, uHeat, uSmoke, uVeil, uFlash, uFocus, uSunI; uniform vec2 uRes, uHeatA, uHeatB, uShake, uSunPos; uniform vec3 uSmokeCol, uFlashCol; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
    float segDist(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*t); }
    void main(){
      vec2 uv = vUv + uShake; float asp = uRes.x/uRes.y;
      // heat shimmer around the exhaust column
      vec2 pa = vec2(uv.x*asp, uv.y), A = vec2(uHeatA.x*asp, uHeatA.y), B = vec2(uHeatB.x*asp, uHeatB.y);
      float hd = segDist(pa, A, B); float hm = uHeat * exp(-hd*hd*90.);
      uv += (vec2(n(uv*vec2(90.,40.) + vec2(0., -uT*6.)), n(uv*vec2(70.,50.) + vec2(3.1, -uT*7.))) - .5) * .012 * hm;
      // lens: chromatic aberration grows toward the edges
      vec2 dc = uv - .5; float r2 = dot(dc,dc);
      vec3 col; float ca = uCA * (0.4 + r2*3.);
      col.r = texture2D(tDiffuse, uv + dc*ca).r; col.g = texture2D(tDiffuse, uv).g; col.b = texture2D(tDiffuse, uv - dc*ca).b;
      // shallow focus at the frame edges (hero macro)
      if (uFocus > .001){ float e = smoothstep(.15,.7, length(dc*vec2(1.,1.2))) * uFocus; vec3 acc = vec3(0.);
        for (int i=0;i<8;i++){ float a = float(i)*.785; acc += texture2D(tDiffuse, uv + vec2(cos(a),sin(a))*e*.006).rgb; } col = mix(col, acc/8., clamp(e*1.6,0.,1.)); }
      // smoke engulfing the lens (used to carry the camera between worlds)
      if (uSmoke > .001){ float s = fb(uv*vec2(asp,1.)*2.3 + vec2(uT*.05, uT*.09)); float s2 = fb(uv*vec2(asp,1.)*5. - vec2(0., uT*.15));
        float d = smoothstep(1.-uSmoke*1.3, 1.-uSmoke*.5, s*.75+s2*.35 + (1.-vUv.y)*.25*uSmoke);
        vec3 sc = uSmokeCol * (.72 + s*.35 + s2*.25) + vec3(.42,.2,.08)*(1.-vUv.y)*.6;
        col = mix(col, sc, clamp(d,0.,1.)); }
      // cloud veil while passing through a deck
      if (uVeil > .001){ float c = fb(uv*vec2(asp,1.)*3. + vec2(0., uT*.4)); col = mix(col, vec3(.62,.58,.78)*(.75+c*.4), clamp(uVeil*(.45+c*.5),0.,1.)); }
      // the sun through an anamorphic lens: a long horizontal streak, a soft starburst, ghosts along the axis
      if (uSunI > .001){ vec2 d = (vUv - uSunPos) * vec2(asp, 1.); float r = length(d);
        float streak = exp(-abs(d.y) * 220.) * exp(-abs(d.x) * 2.2) * .9 + exp(-abs(d.y) * 60.) * exp(-abs(d.x) * 6.) * .35;
        float ang = atan(d.y, d.x); float rays = pow(abs(cos(ang * 4.)), 40.) * exp(-r * 9.) * .5 + pow(abs(cos(ang * 7. + .4)), 60.) * exp(-r * 14.) * .3;
        vec3 fl = vec3(.75,.85,1.) * streak + vec3(1.,.9,.78) * rays + vec3(1.,.85,.7) * exp(-r * 4.) * .25;
        vec2 axis = vec2(.5) - uSunPos; for (int i = 1; i <= 3; i++){ vec2 gp = uSunPos + axis * (float(i) * .55); float gd = length((vUv - gp) * vec2(asp,1.)); fl += vec3(.55,.45,1.) * smoothstep(.06, .0, abs(gd - .03 * float(i))) * .05; }
        col += fl * uSunI; }
      col = mix(col, uFlashCol, uFlash);
      float v = smoothstep(1.15, .25, length(dc*vec2(1.,1.05))*1.25); col *= mix(1., v, uVig);
      col += (h(vUv*uRes + fract(uT*7.)) - .5) * uGrain;
      gl_FragColor = vec4(col, 1.); }`
};

export function makePost(renderer, scene, camera, { bloom = true, half = false, farScene = null, farCamera = null } = {}) {
  const size = renderer.getSize(new THREE.Vector2());
  const composer = new EffectComposer(renderer);
  if (farScene) { composer.addPass(new RenderPass(farScene, farCamera)); const near = new RenderPass(scene, camera); near.clear = false; near.clearDepth = true; composer.addPass(near); }
  else composer.addPass(new RenderPass(scene, camera));
  let bloomPass = null;
  if (bloom) { bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x / (half ? 2 : 1), size.y / (half ? 2 : 1)), 0.85, 0.65, 0.82); composer.addPass(bloomPass); }
  composer.addPass(new OutputPass());
  const final = new ShaderPass(FinalShader); composer.addPass(final);
  return {
    composer, bloom: bloomPass, final: final.uniforms,
    setSize(w, h, pr) { composer.setPixelRatio(pr); composer.setSize(w, h); final.uniforms.uRes.value.set(w * pr, h * pr); if (bloomPass) bloomPass.resolution.set(w / (half ? 2 : 1), h / (half ? 2 : 1)); }
  };
}
