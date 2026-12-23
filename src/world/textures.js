/* Procedural textures. Everything is drawn here so the site needs no
   image fetches for WebGL (and therefore also works opened from disk). */
import * as THREE from 'three';
import tarentoSvg from '../../assets/logo/tarento.svg';

const C = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const rand = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);

export function canvasTex(canvas, { srgb = true, repeat = false, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* value noise for canvas work */
function noiseField(w, h, scale, oct = 4) {
  const g = new Float32Array(w * h);
  const grid = {};
  const r2 = (x, y) => { const k = x + ',' + y; if (!(k in grid)) grid[k] = rand(); return grid[k]; };
  for (let o = 0; o < oct; o++) {
    const s = scale / Math.pow(2, o), amp = Math.pow(0.5, o);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const fx = x / s, fy = y / s, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const a = r2(ix + o * 97, iy), b = r2(ix + 1 + o * 97, iy), c = r2(ix + o * 97, iy + 1), d = r2(ix + 1 + o * 97, iy + 1);
      g[y * w + x] += ((a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy) * amp;
    }
  }
  return g;
}

let logoImg = null;
export function loadLogos() {
  return new Promise(res => {
    const dark = tarentoSvg.replace(/#FFFFFF/gi, '#16114B');
    const im = new Image();
    im.onload = () => { logoImg = im; res(); };
    im.onerror = () => res();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(dark);
  });
}

/* Core first stage: ceramic-white hull with panel seams, frost on the LOX tank, livery. */
export function hullTextures({ w = 768, height = 31, circ = 11.6, livery = 'core', index = 0 } = {}) {
  const h = Math.round(w * height / circ);                  // square pixels: same px/metre around and along
  const [c, x] = C(w, h); const [b, y] = C(w, h);
  const pxm = h / height;                                   // pixels per metre
  // base: warm ceramic white with subtle large-scale tonal variation
  x.fillStyle = '#E9E6DF'; x.fillRect(0, 0, w, h);
  const n = noiseField(w >> 3, (h >> 3) + 1, 48, 4);
  const img = x.getImageData(0, 0, w, h), d = img.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const v = n[((j >> 3) * (w >> 3)) + (i >> 3)] - 1; const k = (j * w + i) * 4;
    const soot = Math.pow(j / h, 6) * 0.22;                 // a little exhaust staining at the base
    d[k] = Math.max(0, d[k] + v * 10 - soot * 120); d[k + 1] = Math.max(0, d[k + 1] + v * 10 - soot * 128); d[k + 2] = Math.max(0, d[k + 2] + v * 9 - soot * 130);
  }
  x.putImageData(img, 0, 0);
  // bump: mid grey base
  y.fillStyle = '#808080'; y.fillRect(0, 0, w, h);
  // horizontal panel seams + rivet rows
  const step = 2.3 * pxm;
  for (let s = step * 0.5; s < h; s += step) {
    x.fillStyle = 'rgba(60,58,70,.22)'; x.fillRect(0, s, w, 2);
    y.fillStyle = '#3a3a3a'; y.fillRect(0, s - 1, w, 4);
    for (let r = 0; r < w; r += 14) { y.fillStyle = '#b0b0b0'; y.fillRect(r, s + 7, 3, 3); y.fillRect(r, s - 9, 3, 3); }
  }
  // vertical seams (4)
  for (let q = 0; q < 4; q++) { const sx = (q / 4) * w + w * 0.125; x.fillStyle = 'rgba(60,58,70,.16)'; x.fillRect(sx, 0, 2, h); y.fillStyle = '#404040'; y.fillRect(sx - 1, 0, 4, h); }

  if (livery === 'core') {
    // navy band + brand orange stripe near the top of the stage
    x.fillStyle = '#16114B'; x.fillRect(0, h * 0.035, w, 0.7 * pxm);
    x.fillStyle = '#EE7B30'; x.fillRect(0, h * 0.035 + 0.85 * pxm, w, 0.22 * pxm);
    // frost on the LOX tank region (pre-launch): cold, rough, slightly blue
    const fr = noiseField(128, 128, 18, 3);
    for (let j = 0; j < h * 0.36; j += 2) for (let i = 0; i < w; i += 2) {
      const v = fr[(((j * 0.25) | 0) % 128) * 128 + ((i >> 3) % 128)];
      const edge = Math.min(1, Math.min(j - h * 0.18, h * 0.36 - j) / (h * 0.03));
      if (j > h * 0.18 && v > 1.02 - edge * 0.15) { x.fillStyle = `rgba(236,242,255,${Math.min(0.55, (v - 0.85) * 1.4) * edge})`; x.fillRect(i, j, 2, 2); y.fillStyle = `rgba(200,200,200,${0.3 * edge})`; y.fillRect(i, j, 2, 2); }
    }
    // Primary livery: TARENTO running down the vehicle (like an agency mark on a real launcher), centred on u = 0.5
    if (logoImg) { const L = 15.5 * pxm, Hh = L * 48 / 207; x.save(); x.translate(w * 0.5, h * 0.6); x.rotate(-Math.PI / 2); x.drawImage(logoImg, -L / 2, -Hh / 2, L, Hh); x.restore(); }
    // TRON 3.0 on the quarter face, smaller
    x.save(); x.translate(w * 0.22, h * 0.5); x.rotate(-Math.PI / 2);
    x.fillStyle = '#121019'; x.font = `600 ${(0.95 * pxm) | 0}px Lexend, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('TRON 3.0', 0, 0); x.restore();
    // small technical stencils
    x.fillStyle = 'rgba(18,16,25,.75)'; x.font = `500 ${(0.22 * pxm) | 0}px Lexend, sans-serif`; x.textAlign = 'left';
    x.fillText('TRN-3 · AGENTIC OUTBOUND', w * 0.57, h * 0.9); x.fillText('FDE CREW ONLY', w * 0.57, h * 0.9 + 0.32 * pxm);
  }
  if (livery === 'booster') {
    x.fillStyle = '#16114B'; x.fillRect(0, h * 0.06, w, 0.55 * pxm);
    if (logoImg) { const lw = 4.2 * pxm, lh = lw * 48 / 207; x.save(); x.translate(w * 0.5, h * 0.62); x.rotate(-Math.PI / 2); x.drawImage(logoImg, -lw / 2, -lh / 2, lw, lh); x.restore(); }
    x.fillStyle = '#121019'; x.font = `600 ${(0.95 * pxm) | 0}px Lexend, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';


  }
  const off = livery === 'core' ? 0.375 : 0.5;            // core livery faces the gap between boosters (az 45°)
  const map = canvasTex(c); map.wrapS = THREE.RepeatWrapping; map.offset.x = off;
  const bump = canvasTex(b, { srgb: false }); bump.wrapS = THREE.RepeatWrapping; bump.offset.x = off;
  return { map, bump };
}

/* interstage / dark composite: fine weave */
export function carbonTexture() {
  const [c, x] = C(512, 512); x.fillStyle = '#17161c'; x.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 512; j += 8) for (let i = 0; i < 512; i += 8) { const o = ((i + j) / 8) % 2; x.fillStyle = o ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.25)'; x.fillRect(i, j, 8, 4); }
  const t = canvasTex(c, { repeat: true }); t.repeat.set(6, 2); return t;
}

/* gold MLI foil for the payload: crinkled */
export function foilTextures() {
  const s = 512, [c, x] = C(s, s), [b, y] = C(s, s);
  const n = noiseField(128, 128, 10, 5);
  const img = x.createImageData(s, s), bi = y.createImageData(s, s);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const v = n[((j >> 2) * 128) + (i >> 2)], k = (j * s + i) * 4, f = Math.abs(Math.sin(v * 5)) * 0.5 + 0.35;
    img.data[k] = 170 + f * 50; img.data[k + 1] = 120 + f * 45; img.data[k + 2] = 45 + f * 20; img.data[k + 3] = 255;
    const g = (f * 255) | 0; bi.data[k] = bi.data[k + 1] = bi.data[k + 2] = g; bi.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0); y.putImageData(bi, 0, 0);
  return { map: canvasTex(c, { repeat: true }), bump: canvasTex(b, { srgb: false, repeat: true }) };
}

/* the pad: wet concrete, painted markings, a giant Tarento mark */
export function padTextures() {
  const s = 2048, [c, x] = C(s, s), [r, y] = C(s, s);
  x.fillStyle = '#1b1a22'; x.fillRect(0, 0, s, s);
  const n = noiseField(256, 256, 40, 5);
  const img = x.getImageData(0, 0, s, s), ri = y.createImageData(s, s);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const v = n[((j >> 3) * 256) + (i >> 3)], k = (j * s + i) * 4;
    img.data[k] += (v - 1) * 12; img.data[k + 1] += (v - 1) * 11; img.data[k + 2] += (v - 1) * 14;
    const wet = 70 + Math.max(0, Math.min(1, (v - 0.85) * 2.2)) * 140;    // puddles = low roughness
    ri.data[k] = ri.data[k + 1] = ri.data[k + 2] = Math.max(20, Math.min(255, wet)); ri.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0); y.putImageData(ri, 0, 0);
  // expansion joints
  x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 3;
  for (let i = 0; i <= s; i += s / 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, s); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(s, i); x.stroke(); }
  // painted rings + hazard ticks around the flame trench
  x.strokeStyle = 'rgba(255,196,107,.55)'; x.lineWidth = 6;
  [0.1, 0.13].forEach(rr => { x.beginPath(); x.arc(s / 2, s / 2, s * rr, 0, Math.PI * 2); x.stroke(); });
  for (let a = 0; a < 72; a++) { const an = a / 72 * Math.PI * 2; x.save(); x.translate(s / 2 + Math.cos(an) * s * 0.115, s / 2 + Math.sin(an) * s * 0.115); x.rotate(an); x.fillStyle = a % 2 ? 'rgba(255,196,107,.5)' : 'rgba(0,0,0,0)'; x.fillRect(-6, -26, 12, 52); x.restore(); }
  // Tarento mark painted big on the pad (seen from above as the camera rises)
  if (logoImg) {
    x.globalAlpha = 0.28; const lw = s * 0.36, lh = lw * 48 / 207; x.drawImage(logoImg, s * 0.5 - lw / 2, s * 0.72, lw, lh); x.globalAlpha = 1;
  }
  const map = canvasTex(c), rough = canvasTex(r, { srgb: false });
  return { map, rough };
}

/* soft smoke sprite (premultiplied-friendly) */
export function smokeTexture() {
  const s = 256, [c, x] = C(s, s);
  const n = noiseField(64, 64, 10, 4);
  const img = x.createImageData(s, s);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const dx = i / s - 0.5, dy = j / s - 0.5, r = Math.sqrt(dx * dx + dy * dy) * 2;
    const v = n[((j >> 2) * 64) + (i >> 2)];
    const a = Math.max(0, 1 - r) ** 1.8 * (0.55 + 0.45 * Math.min(1, Math.max(0, v - 0.3) * 1.4));
    const k = (j * s + i) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = a * 255;
  }
  x.putImageData(img, 0, 0);
  return canvasTex(c, { srgb: false });
}

/* round flare sprite for lights */
export function flareTexture() {
  const s = 128, [c, x] = C(s, s);
  const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,240,220,.85)'); g.addColorStop(0.4, 'rgba(255,200,140,.18)'); g.addColorStop(1, 'rgba(255,180,120,0)');
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  return canvasTex(c, { srgb: false });
}
