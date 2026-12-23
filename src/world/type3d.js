/* Honk in three dimensions.
   Honk is a colour font: a navy plate behind a gradient face. We split it into two
   monochrome fonts (face + plate) and rebuild it as a real object: a lit gradient
   face over a stack of navy plates = genuine extrusion that light, smoke and the
   camera can move around. */
import * as THREE from 'three';
import { Text } from 'troika-three-text';
import honkStencil from '../fonts/honk-face.js';   // colour layer 2: navy stencil with the letter cut out
import honkPlate from '../fonts/honk-plate.js';     // colour layer 1: the square that carries the gradient
import lexend from '../fonts/lexend.js';

const STOPS = ['#FFF4DE', '#FFCE86', '#FFB960', '#EE7B30'];

function faceMaterial(glow) {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, metalness: 0.1, emissive: new THREE.Color('#ffffff'), emissiveIntensity: glow });
  m.userData.u = { heat: { value: 0 } };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.heat = m.userData.u.heat;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGuv;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvGuv = uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vGuv; uniform float heat;
      vec3 honkGrad(float t){ vec3 a=vec3(1.0,.957,.871), b=vec3(1.0,.808,.525), c=vec3(1.0,.725,.376), d=vec3(.933,.482,.188);
        return t>.66 ? mix(b,a,(t-.66)/.34) : t>.33 ? mix(c,b,(t-.33)/.33) : mix(d,c,t/.33); }`)
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec3 g = pow(honkGrad(clamp(vGuv.y,0.,1.)), vec3(2.2));
        g = mix(g, vec3(1.0,.45,.12), heat * (1.-vGuv.y) * .7);
        vec4 diffuseColor = vec4( g * diffuse, opacity );`)
      .replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive * diffuseColor.rgb;');
  };
  return m;
}

export class HonkWord {
  constructor(text, { size = 8, depth = 0.55, layers = 22, glow = 0.18, plateColor = '#16114B', anchorX = 'center', anchorY = 'bottom', letterSpacing = 0 } = {}) {
    this.group = new THREE.Group();
    this.faceMat = faceMaterial(glow);
    this.plateMat = new THREE.MeshStandardMaterial({ color: plateColor, roughness: 0.62, metalness: 0.1, emissive: new THREE.Color('#2a1f8f'), emissiveIntensity: 0.08 });
    this.size = size; this.layers = [];
    const make = (font, mat, z) => {
      const t = new Text(); t.text = text; t.font = font; t.fontSize = size; t.anchorX = anchorX; t.anchorY = anchorY; t.letterSpacing = letterSpacing;
      t.material = mat; t.position.z = z; t.sdfGlyphSize = 128; t.depthOffset = 0; this.group.add(t); return t;
    };
    const step = (depth * size) / layers;
    for (let i = layers; i >= 1; i--) this.layers.push(make(honkPlate, this.plateMat, -i * step));
    this.stencilMat = new THREE.MeshStandardMaterial({ color: plateColor, roughness: 0.5, metalness: 0.15, emissive: new THREE.Color('#2a1f8f'), emissiveIntensity: 0.05 });
    this.stencil = make(honkStencil, this.stencilMat, size * 0.012);
    // The gradient face is a square per glyph in Honk, so it is real geometry here (lit, with the brand ramp in a shader).
    this.ready = new Promise(res => this.stencil.sync(() => {
      const info = this.stencil.textRenderInfo, gb = info.glyphBounds, n = gb.length / 4; this.bounds = info.blockBounds;
      const pos = [], uv = [], idx = [];
      for (let i = 0; i < n; i++) {
        const x0 = gb[i * 4], y0 = gb[i * 4 + 1], x1 = gb[i * 4 + 2], y1 = gb[i * 4 + 3]; if (x1 - x0 < 1e-4) continue;
        const k = pos.length / 3, ix = (x1 - x0) * 0.03, iy = (y1 - y0) * 0.03;
        pos.push(x0 + ix, y0 + iy, 0, x1 - ix, y0 + iy, 0, x1 - ix, y1 - iy, 0, x0 + ix, y1 - iy, 0); uv.push(0, 0, 1, 0, 1, 1, 0, 1); idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      this.face = new THREE.Mesh(g, this.faceMat); this.face.position.z = size * 0.006; this.group.add(this.face);
      res(this);
    }));
    this.layers.forEach(t => t.sync());
  }
  set heat(v) { this.faceMat.userData.u.heat.value = v; }
  dispose() { this.group.traverse(o => o.dispose && o.dispose()); }
}

export function label3D(text, { size = 1, color = '#ffffff', anchorX = 'center', anchorY = 'middle', maxWidth = Infinity, opacity = 1 } = {}) {
  const t = new Text(); t.text = text; t.font = lexend; t.fontSize = size; t.color = color; t.anchorX = anchorX; t.anchorY = anchorY; t.maxWidth = maxWidth;
  t.material = new THREE.MeshBasicMaterial({ transparent: true, opacity, depthWrite: false, toneMapped: false });
  t.sync(); return t;
}
