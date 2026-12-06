import * as THREE from 'three';
import { PixelEngine, defaultLook, LOOK_PRESETS } from './engine/pixel-engine.js';
import { Environment } from './engine/environment.js';
import { Ambience } from './engine/audio.js';
import { disposeTree } from './scenes/kit.js';
import Tropical from './scenes/tropical.js';

const params = new URLSearchParams(location.search);
const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
const STAGE = [1280, 800];

const canvas = document.getElementById('c');
const engine = new PixelEngine(canvas);
const env = new Environment();
const audio = new Ambience();
audio.setVolume(0);

engine.setOutput(STAGE[0], STAGE[1]);

let world = null;
let scene3d = null;
let camDrift = 0;
let ditherOn = true;
let last = performance.now() / 1000;
const baseAz = Tropical.view?.azimuth ?? 48;
const baseEl = Tropical.view?.elevation ?? 32;

function load() {
  if (scene3d) {
    disposeTree(world?.root);
    world = null;
    scene3d = null;
  }
  scene3d = new THREE.Scene();
  env.auroraOn = false;
  env.lampsOverride = null;
  env.sky = { milky: 0, aurora: 0, moon: 0.35, moonPos: [0.82, 0.8], ...(Tropical.sky || {}) };
  world = Tropical.create({ engine, env, audio });
  scene3d.add(world.root);
  env.attach(scene3d, world.info);
  engine.mirror = Tropical.mirror ? { ...Tropical.mirror } : null;
  engine.prepareScene(scene3d);
  Object.assign(engine.look, defaultLook(), Tropical.look || {});
  engine.applyLook();
  if (Tropical.view) {
    const { target, ...rest } = Tropical.view;
    Object.assign(engine.view, rest);
    if (target) engine.view.target.set(...target);
  }
  env.setHour(Tropical.env?.hour ?? 11.2);
  env.setWeather(Tropical.env?.weather ?? 'clear', true);
  document.getElementById('title').textContent = 'Tropical island pixel diorama';
}

load();
const baseLook = { ...engine.look };

function frame(nowMs) {
  requestAnimationFrame(frame);
  const t = nowMs / 1000;
  const dt = Math.min(0.05, Math.max(0, t - last));
  last = t;
  if (!REDUCE) {
    env.update(dt);
    world?.update?.(t, dt, env);
    camDrift += dt;
    engine.view.azimuth = baseAz + Math.sin(camDrift * 0.12) * 2.2;
    engine.view.elevation = baseEl + Math.sin(camDrift * 0.09) * 0.8;
  } else {
    // keep env lights consistent without advancing weather cycle
    env.update(0);
  }
  engine.render(scene3d, env);
}
requestAnimationFrame(frame);

const ditherBtn = document.getElementById('dither');
ditherBtn?.addEventListener('click', () => {
  ditherOn = !ditherOn;
  engine.look.dither = ditherOn ? baseLook.dither : 0;
  engine.look.quantize = ditherOn ? baseLook.quantize : 'none';
  engine.applyLook();
  ditherBtn.setAttribute('aria-pressed', ditherOn ? 'true' : 'false');
  ditherBtn.textContent = ditherOn ? 'Dither on' : 'Dither off';
});

document.getElementById('crunchy')?.addEventListener('click', () => {
  Object.assign(engine.look, LOOK_PRESETS.Crunchy, { pixelSize: 4 });
  engine.applyLook();
  Object.assign(baseLook, engine.look);
  ditherOn = true;
  if (ditherBtn) {
    ditherBtn.setAttribute('aria-pressed', 'true');
    ditherBtn.textContent = 'Dither on';
  }
});

if (REDUCE) document.documentElement.classList.add('reduced');
