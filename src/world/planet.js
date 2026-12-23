/* The far world, in kilometres: Earth, its atmosphere, the sun and the Milky Way.
   Rendered first with its own camera, then the metre-scale rocket world is composited on top.
   Earth imagery: Solar System Scope (CC BY 4.0), derived from NASA data. */
import * as THREE from 'three';

export const R_EARTH = 6371;
export const R_ATMO = 6371 + 95;

const loadTex = (src, srgb = true) => new Promise(res => {
  const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.needsUpdate = true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; res(t); }; im.onerror = () => res(null); im.src = src;
});

const ATMO_FN = `
  float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm3(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n3(p); p*=2.07; a*=.5; } return s; }

  uniform vec3 uSun, uCam; uniform float uRp, uRa, uDensity;
  vec2 raySphere(vec3 ro, vec3 rd, float r){ float b = dot(ro, rd), c = dot(ro, ro) - r*r, h = b*b - c; if (h < 0.) return vec2(1e9, -1e9); h = sqrt(h); return vec2(-b - h, -b + h); }
  // single-scattering approximation along the view ray through the air shell
  vec4 atmosphere(vec3 ro, vec3 rd){
    vec2 a = raySphere(ro, rd, uRa); if (a.y < 0.) return vec4(0.);
    vec2 p = raySphere(ro, rd, uRp);
    float t0 = max(a.x, 0.), t1 = a.y; if (p.x > 0.) t1 = min(t1, p.x);
    float L = max(t1 - t0, 0.);
    vec3 acc = vec3(0.); float opt = 0.;
    const int N = 10;
    for (int i = 0; i < N; i++){
      float t = t0 + (float(i) + .5) / float(N) * L; vec3 x = ro + rd * t;
      float hgt = (length(x) - uRp) / (uRa - uRp); float d = exp(-hgt * 8.5);    // density falls with altitude
      vec3 n = normalize(x); float sunUp = dot(n, uSun);
      float pd = dot(x, uSun); float perp = length(x - uSun * pd); float lit = pd > 0. ? 1. : smoothstep(uRp + 2., uRp + 30., perp);   // inside Earth's shadow or not
      // sunlight that skims the lower air arrives reddened; higher layers keep it white (that is what layers the limb)
      vec3 tint = mix(vec3(1.,.34,.10), vec3(1.), smoothstep(-.08, .3, sunUp + hgt * .35));
      vec3 sky = mix(vec3(1.,.6,.3), vec3(.2,.42,1.), smoothstep(.0, .55, hgt));   // low air glows warm, high air scatters blue
      acc += d * lit * tint * sky; opt += d;
    }
    acc *= L / float(N) * uDensity; opt *= L / float(N) * uDensity;
    float mu = dot(rd, uSun);
    float rayleigh = .75 * (1. + mu*mu);
    float g = .76, mie = (1. - g*g) / pow(1. + g*g - 2.*g*mu, 1.5) * .09;
    vec3 col = acc * (rayleigh * 1.6 + vec3(1.,.85,.65) * mie * 3.5);
    return vec4(col, 1. - exp(-opt * .5));
  }`;

export async function makePlanet(renderer, tex) {
  const g = new THREE.Group();
  const [day, night, brc] = await Promise.all([loadTex(tex.day), loadTex(tex.night), loadTex(tex.brc, false)]);
  const U = { uSun: { value: new THREE.Vector3(1, 0, 0) }, uCam: { value: new THREE.Vector3() }, uRp: { value: R_EARTH }, uRa: { value: R_ATMO }, uDensity: { value: 0.0016 }, uT: { value: 0 }, uExposure: { value: 1 } };

  // the surface
  const surf = new THREE.ShaderMaterial({
    uniforms: Object.assign({ tDay: { value: day }, tNight: { value: night }, tBrc: { value: brc } }, U),
    vertexShader: `varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: ATMO_FN + `
      uniform sampler2D tDay, tNight, tBrc; uniform float uT, uExposure; varying vec2 vUv; varying vec3 vW, vN;
      void main(){
        vec3 n = normalize(vN), v = normalize(uCam - vW), L = uSun;
        // relief: derivative bump from the height channel
        float hC = texture2D(tBrc, vUv).r; vec2 du = vec2(1./4096., 0.), dv = vec2(0., 1./2048.);
        float hx = texture2D(tBrc, vUv + du).r - hC, hy = texture2D(tBrc, vUv + dv).r - hC;
        vec3 t = normalize(cross(vec3(0.,1.,0.), n)), b = cross(n, t); vec3 nb = normalize(n - (t*hx + b*hy) * 1.6);
        float NL = dot(nb, L), dayK = smoothstep(-.08, .22, dot(n, L));
        vec3 albedo = pow(texture2D(tDay, vUv).rgb, vec3(2.2));
        float rough = texture2D(tBrc, vUv).g; float ocean = 1. - smoothstep(.15, .45, rough);
        // cloud shadow: sample the cloud layer offset toward the sun
        vec2 cuv = vUv + vec2(uT * .0004, 0.); float cl = texture2D(tBrc, cuv).b; float shadow = 1. - .45 * smoothstep(.2, .8, texture2D(tBrc, cuv + vec2(.0012, .0006)).b);
        vec3 sunCol = mix(vec3(1.,.48,.22), vec3(1.,.97,.92), smoothstep(0., .35, dot(n, L)));
        vec3 col = albedo * sunCol * max(NL, 0.) * shadow * 1.05;
        col = mix(col, col * vec3(.78,.9,1.15), ocean * .6);
        vec3 h = normalize(L + v); col += sunCol * ocean * pow(max(dot(n, h), 0.), 90.) * 3.2 * dayK * shadow;   // sun glint on the sea
        vec3 lights = pow(texture2D(tNight, vUv).rgb, vec3(1.6)) * vec3(1.,.72,.42) * 2.6;                       // cities, warm amber
        col += lights * (1. - smoothstep(-.12, .06, dot(n, L))) * (1. - cl * .8);
        vec4 a = atmosphere(uCam, -v);
        col = col * (1. - a.a * .25) + a.rgb * .3;
        gl_FragColor = vec4(col * uExposure, 1.); }`
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(R_EARTH, 256, 160), surf); g.add(earth);

  // clouds as their own shell: lit, moving, with soft edges
  const cloudMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: Object.assign({ tBrc: { value: brc } }, U),
    vertexShader: `varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: ATMO_FN + `uniform sampler2D tBrc; uniform float uT, uExposure; varying vec2 vUv; varying vec3 vW, vN;
      void main(){ float c = texture2D(tBrc, vUv + vec2(uT * .0004, 0.)).b; float det = fbm3(vW * .045) * .55 + fbm3(vW * .16) * .45; c = smoothstep(.22, .9, c * (.55 + det * .9));
        float NL = dot(normalize(vN), uSun); float lit = smoothstep(-.12, .3, NL);
        vec3 col = mix(vec3(1.,.5,.28), vec3(1.), smoothstep(.0, .35, NL)) * lit * .82 + vec3(.02,.02,.05);
        gl_FragColor = vec4(col * uExposure, c * .9 * (.25 + .75 * lit)); }` });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(R_EARTH + 9, 256, 160), cloudMat); g.add(clouds);

  // the air shell: drawn over the disc and the limb, computed per pixel along the view ray
  const atmoMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
    uniforms: U,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: ATMO_FN + `uniform float uExposure; varying vec3 vW; void main(){ vec3 rd = normalize(vW - uCam); vec4 a = atmosphere(uCam, rd);
      // only the limb here (the disc already includes its own haze)
      vec2 p = raySphere(uCam, rd, uRp); float overDisc = (p.x > 0. && p.x < 1e8) ? 0. : 1.;
      float tca = -dot(uCam, rd); float hmin = length(uCam + rd * max(tca, 0.)) - uRp;
      vec3 glow = vec3(.35,1.,.62) * exp(-pow((hmin - 88.) / 3.5, 2.)) * .012;           // airglow line on the night limb
      // the sunrise band: art-directed layering over the physical scattering (red-orange → gold → thin blue → black)
      float hh = max(hmin, 0.);
      vec3 band = mix(vec3(1.,.28,.08), vec3(1.,.72,.38), smoothstep(2., 18., hh)); band = mix(band, vec3(.5,.62,1.), smoothstep(16., 42., hh)); band *= 1. - smoothstep(40., 95., hh);
      vec3 lp = normalize(uCam + rd * max(tca, 0.)); float term = smoothstep(-.3, .15, dot(lp, uSun));
      float mu2 = max(dot(rd, uSun), 0.); float near = pow(mu2, 6.) * 1.1 + pow(mu2, 2.) * .06;
      glow += band * term * near * (hmin > -1. ? 1. : 0.) * .55;
      gl_FragColor = vec4((a.rgb * .7 + glow) * overDisc * uExposure, 1.); }` });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(R_ATMO, 256, 160), atmoMat); g.add(atmo);

  // rotate so a city-dense coastline and ocean sit under the flight path
  const sph = (lat, lon) => { const th = (90 - lat) * Math.PI / 180, ph = (lon / 360 + 0.5) * Math.PI * 2; return new THREE.Vector3(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)); };
  const P = sph(20.5, 79), E = sph(20.5, 80).sub(P).normalize();
  const q1 = new THREE.Quaternion().setFromUnitVectors(P, new THREE.Vector3(0, 1, 0)); const e2 = E.applyQuaternion(q1); e2.y = 0; e2.normalize();
  const q2 = new THREE.Quaternion().setFromUnitVectors(e2, new THREE.Vector3(0, 0, -1)); const q = q2.multiply(q1);
  earth.quaternion.copy(q); clouds.quaternion.copy(q); const baseQ = q.clone();
  return { group: g, U, earth, clouds, atmo, baseQ, setInside(inside) { atmoMat.side = inside ? THREE.BackSide : THREE.FrontSide; } };
}

/* the Milky Way as the backdrop: a real panorama, exposed like a camera would */
export async function makeSkyDome(tex) {
  const t = await loadTex(tex.sky);
  const mat = new THREE.ShaderMaterial({ depthWrite: false, side: THREE.BackSide, uniforms: { tSky: { value: t }, uI: { value: 1 }, uTwilight: { value: 0 }, uSunUp: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }',
    fragmentShader: `uniform sampler2D tSky; uniform float uI, uTwilight; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + .5, asin(clamp(d.y,-1.,1.)) / 3.14159265 + .5);
        vec3 s = pow(texture2D(tSky, uv).rgb, vec3(2.2)) * 1.6;
        s = mix(s, s * vec3(.85,.8,1.1), .5);                                        // grade the sky toward the brand violet
        float h = d.y;                                                               // ground twilight (only on the pad)
        vec3 zen = vec3(.006,.005,.024), mid = vec3(.03,.018,.10), hor = vec3(.20,.075,.36), band = vec3(.95,.42,.22);
        vec3 tw = mix(hor, mid, smoothstep(0.,.22,h)); tw = mix(tw, zen, smoothstep(.18,.85,h)); tw += band * exp(-abs(h+.012)*55.) * .32;
        tw = mix(tw, hor*.4, smoothstep(0.,-.04,h));
        vec3 col = mix(s * uI, tw + s * uI * .35 * smoothstep(.05, .5, h), uTwilight);
        gl_FragColor = vec4(col, 1.); }` });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), mat); m.frustumCulled = false; m.renderOrder = -10; m.scale.setScalar(5e5);
  m.rotation.set(0.6, 0.2, -0.9);
  return { mesh: m, mat };
}

/* the sun: a white-hot disc with a soft corona; the lens does the rest in post */
export function makeSun() {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, uniforms: { uI: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uI; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float core = smoothstep(.09,.07,r) * 40.;
      float corona = exp(-r * 7.) * 6. + exp(-r * 2.2) * .5; vec3 c = vec3(1.,.95,.86) * (core + corona); gl_FragColor = vec4(c * uI, 1.); }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.frustumCulled = false; m.renderOrder = -5;
  return { mesh: m, mat };
}
