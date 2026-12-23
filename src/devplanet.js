import * as THREE from 'three';
import { makePlanet, makeSkyDome, makeSun, R_EARTH } from './world/planet.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
(async () => {
  const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true }); R.setSize(innerWidth, innerHeight, false); R.setPixelRatio(1);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 1, 2e6);
  const p = await makePlanet(R, window.TRON_TEX), sky = await makeSkyDome(window.TRON_TEX), sun = makeSun();
  sc.add(sky.mesh, p.group, sun.mesh); sky.mat.uniforms.uTwilight.value = 0;
  const C = new EffectComposer(R); C.addPass(new RenderPass(sc, cam)); C.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.9, 0.6, 0.85)); C.addPass(new OutputPass());
  window.SHOT = (alt, pitch, sunAng, yaw = 0, sunEl = 0.0) => {
    cam.position.set(0, R_EARTH + alt, 0); cam.rotation.set(0, 0, 0, 'YXZ'); cam.rotation.y = yaw; cam.rotation.x = pitch;
    const sd = new THREE.Vector3(Math.sin(sunAng) * Math.cos(sunEl), Math.sin(sunEl), -Math.cos(sunAng) * Math.cos(sunEl)).normalize();
    // put the sun relative to the local horizon: sunEl measured from the local horizontal
    p.U.uSun.value.copy(sd); p.U.uCam.value.copy(cam.position);
    sky.mesh.position.copy(cam.position);
    sun.mesh.position.copy(cam.position).addScaledVector(sd, 2e5); sun.mesh.scale.setScalar(9000); sun.mesh.lookAt(cam.position);
    p.setInside(alt < 95);
    C.render();
  };
  window.P = p; window.THREE = THREE; window.READY = true;
})();
