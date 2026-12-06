import * as THREE from 'three';
import * as K from './kit.js';
import { toon } from '../engine/materials.js';

// Tropical island pixel diorama.
 // Layout matched to public cozy-farm island keyframes (not affiliated).
// Geometry is procedural; no third-party game assets.

const SIZE = 16, CELLS = 44, WATER = 0, BASE = -3.5, STEP = 0.26;
const S2 = Math.SQRT1_2;
// u → right of default view, v → toward camera (noxe convention)
const toUV = (x, z) => [(x - z) * S2, (x + z) * S2];
const toXZ = (u, v) => [(u + v) * S2, (v - u) * S2];

// Quack-like composition: lagoon front-left, lighthouse screen-right, garden back-left
const HEAD = toXZ(5.4, 1.55); // lighthouse on right spit
const HOME = toXZ(1.6, -1.15); // cottage + mill inland of beach
const GARDEN = toXZ(-4.8, -3.6); // plots upper-left
const PIER = { x0: -0.4, x1: 4.6, z: toXZ(1.2, 2.6)[1], deck: 0.4 };
// Fix pier z to a world z that runs into the lagoon toward +v
(() => {})();
const pierAnchor = toXZ(1.1, 2.35);
const PIER_Z = pierAnchor[1];
const PIER_X0 = toXZ(-0.2, 2.35)[0];
const PIER_X1 = toXZ(3.8, 2.35)[0];

const PATH = [
  toXZ(-4.2, -3.2),
  toXZ(-2.4, -2.0),
  toXZ(-0.4, -1.1),
  toXZ(1.0, -0.6),
  toXZ(2.4, 0.2),
  HEAD.map((v, i) => (i === 0 ? v - 0.6 : v - 0.9)),
];
const PATH2 = [toXZ(-3.6, -1.4), toXZ(-2.2, 0.2), toXZ(-0.6, 1.4), toXZ(1.4, 1.9)];

const bump = (x, z, [cx, cz], r) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));
function segDist(px, pz, [ax, az], [bx, bz]) {
  const dx = bx - ax, dz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}
const pathDist = (x, z) => {
  let d = Infinity;
  for (const line of [PATH, PATH2]) for (let i = 0; i < line.length - 1; i++) d = Math.min(d, segDist(x, z, line[i], line[i + 1]));
  return d;
};

function palmGeometry(rand, { h = 3.5, trunk = '#8a5a32', frond = '#3f9a4e', frond2 = '#2f7a3c' } = {}) {
  const parts = [];
  const trunkGeo = new THREE.CylinderGeometry(0.1, 0.16, h * 0.82, 6);
  trunkGeo.translate(0, h * 0.41, 0);
  K.paint(trunkGeo, trunk);
  const leanZ = (rand() - 0.5) * 0.22;
  const leanX = (rand() - 0.5) * 0.14;
  trunkGeo.rotateZ(leanZ);
  trunkGeo.rotateX(leanX);
  parts.push(trunkGeo);
  const tipY = h * 0.86;
  // Long radial spike fronds — read as palms after pixel crunch
  for (let i = 0; i < 9; i++) {
    const len = 1.35 + rand() * 0.55;
    const fr = new THREE.BoxGeometry(0.14, 0.06, len);
    fr.translate(0, 0, len * 0.42);
    fr.rotateX(-0.35 - rand() * 0.35);
    fr.rotateY((i / 9) * Math.PI * 2 + rand() * 0.15);
    fr.translate(0, tipY, 0);
    K.paint(fr, i % 2 ? frond : frond2);
    parts.push(fr);
    // secondary shorter frond
    const fr2 = new THREE.BoxGeometry(0.1, 0.05, len * 0.7);
    fr2.translate(0, 0, len * 0.28);
    fr2.rotateX(-0.55 - rand() * 0.25);
    fr2.rotateY((i / 9) * Math.PI * 2 + 0.35);
    fr2.translate(0, tipY - 0.05, 0);
    K.paint(fr2, frond2);
    parts.push(fr2);
  }
  const crown = new THREE.SphereGeometry(0.18, 5, 4);
  crown.translate(0, tipY + 0.02, 0);
  K.paint(crown, '#2a6b34');
  parts.push(crown);
  return K.merge(parts);
}

function coralPlate(rand, { s = 1, color = '#c44f9a' } = {}) {
  const parts = [];
  const n = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < n; i++) {
    const plate = new THREE.CylinderGeometry(0.42 * s * (0.65 + rand() * 0.55), 0.48 * s, 0.07 * s, 6);
    plate.rotateX(Math.PI / 2);
    plate.translate((rand() - 0.5) * 0.7 * s, 0.05 * s + i * 0.025, (rand() - 0.5) * 0.7 * s);
    plate.rotateY(rand() * Math.PI);
    plate.rotateZ((rand() - 0.5) * 0.45);
    K.paint(plate, color);
    parts.push(plate);
  }
  for (let i = 0; i < 4; i++) {
    const stub = new THREE.CylinderGeometry(0.05 * s, 0.09 * s, 0.42 * s, 5);
    stub.translate((rand() - 0.5) * 0.35 * s, 0.22 * s, (rand() - 0.5) * 0.35 * s);
    K.paint(stub, color);
    parts.push(stub);
  }
  // fan leaf
  const fan = new THREE.ConeGeometry(0.5 * s, 0.55 * s, 6, 1, true);
  fan.rotateX(1.2);
  fan.translate(0, 0.2 * s, 0.15 * s);
  K.paint(fan, color);
  parts.push(fan);
  return K.merge(parts);
}

function windmillAddon(rand) {
  const g = new THREE.Group();
  const post = K.mesh(new THREE.BoxGeometry(0.14, 1.45, 0.14), toon('#8a6a4a'));
  post.position.set(1.35, 1.1, 0.35);
  g.add(post);
  const hub = K.mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.14, 8), toon('#efe6d6'));
  hub.rotation.z = Math.PI / 2;
  hub.position.set(1.35, 1.75, 0.48);
  g.add(hub);
  const blades = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const blade = K.mesh(new THREE.BoxGeometry(0.14, 1.25, 0.05), toon(i % 2 ? '#efe6d6' : '#d4c4a8'));
    blade.position.y = 0.55;
    const arm = new THREE.Group();
    arm.add(blade);
    arm.rotation.z = (i * Math.PI) / 2;
    blades.add(arm);
  }
  blades.position.copy(hub.position);
  g.add(blades);
  g.userBlades = blades;
  return g;
}

function gardenPlots(rand, ground) {
  const g = new THREE.Group();
  const ox = GARDEN[0], oz = GARDEN[1];
  const soil = toon('#7a5a38', { noise: 0.25, noiseScale: 6 });
  const cropColors = ['#5f9f4b', '#78bb5b', '#c44f9a', '#ffd85c', '#e07050'];
  for (let i = 0; i < 4; i++) {
    const x = ox + (i % 2) * 1.4;
    const z = oz + Math.floor(i / 2) * 1.3;
    const bed = K.mesh(new THREE.BoxGeometry(1.15, 0.12, 1.0), soil, { cast: false });
    const y = ground(x, z);
    bed.position.set(x, y + 0.06, z);
    g.add(bed);
    g.add(
      K.fence(
        [
          [x - 0.58, z - 0.5],
          [x + 0.58, z - 0.5],
          [x + 0.58, z + 0.5],
          [x - 0.58, z + 0.5],
          [x - 0.58, z - 0.5],
        ],
        () => y,
        { color: '#8a6a4a', spacing: 0.38 },
      ),
    );
    for (let c = 0; c < 10; c++) {
      const crop = K.mesh(new THREE.ConeGeometry(0.09, 0.3, 4), toon(cropColors[(i + c) % cropColors.length]));
      crop.position.set(x + (rand() - 0.5) * 0.75, y + 0.22, z + (rand() - 0.5) * 0.6);
      g.add(crop);
    }
  }
  // picnic table
  const table = K.mesh(new THREE.BoxGeometry(0.75, 0.08, 0.48), toon('#a8794c'));
  table.position.set(ox + 2.55, ground(ox + 2.55, oz + 0.3) + 0.36, oz + 0.3);
  g.add(table);
  for (const sx of [-0.28, 0.28]) {
    const leg = K.mesh(new THREE.BoxGeometry(0.06, 0.34, 0.06), toon('#8a6a4a'));
    leg.position.set(table.position.x + sx, table.position.y - 0.2, table.position.z);
    g.add(leg);
  }
  // small shed
  const shed = K.mesh(new THREE.BoxGeometry(0.9, 0.7, 0.7), toon('#c4a078'));
  shed.position.set(ox - 0.4, ground(ox - 0.4, oz - 1.5) + 0.35, oz - 1.5);
  g.add(shed);
  const shedRoof = K.mesh(new THREE.BoxGeometry(1.05, 0.08, 0.85), toon('#8a4030'));
  shedRoof.position.set(shed.position.x, shed.position.y + 0.4, shed.position.z);
  g.add(shedRoof);
  return g;
}

/** Quack-like corner spill: thin bright ribbons pouring down the front-right cut. */
function edgeFoam(size, level, heightAt, base) {
  const g = new THREE.Group();
  const bright = toon('#ffffff', { noise: 0.03, transparent: true, opacity: 0.98 });
  const soft = toon('#bfe9f4', { noise: 0.06, transparent: true, opacity: 0.7 });
  const half = size / 2;
  // Only the corner arc (~90°), no surface lip fence
  for (let i = 0; i < 20; i++) {
    const a = (i / 19) * (Math.PI * 0.55);
    const x = half - Math.sin(a) * 0.05;
    const z = half - Math.cos(a) * 0.05;
    // walk along both faces
    const x2 = half - 0.05 - i * 0.18;
    const z2 = half - 0.05 - (19 - i) * 0.18;
    for (const [px, pz, drop] of [
      [half + 0.04, half - 0.5 - i * 0.2, 2.6 + (i % 3) * 0.25],
      [half - 0.5 - i * 0.2, half + 0.04, 2.5 + (i % 4) * 0.2],
    ]) {
      if (px < half - 4.2 || pz < half - 4.2) continue;
      const ribbon = K.mesh(new THREE.BoxGeometry(0.1, drop, 0.14), bright, { cast: false, receive: false });
      ribbon.position.set(px, level - drop * 0.5, pz);
      g.add(ribbon);
      if (i % 2 === 0) {
        const mist = K.mesh(new THREE.BoxGeometry(0.2, 0.45, 0.2), soft, { cast: false, receive: false });
        mist.position.set(px - 0.08, level - drop * 0.85, pz - 0.08);
        g.add(mist);
      }
    }
  }
  return g;
}

export default {
  name: 'Tropical',
  // Frame closer to Quack keyframes: lagoon fills lower-left, spit on right
  view: { target: [0.4, 0.05, 1.4], size: 12.4, azimuth: 38, elevation: 37 },
  look: { pixelSize: 3, quantize: 'levels', levels: 12, dither: 0.58, outline: 0.5, highlight: 0.32, saturation: 1.24, vignette: 0.14 },
  env: { hour: 11.4, weather: 'clear' },
  audio: { water: 0.7, birds: 1, crickets: 0.35 },
  mirror: { y: 0 },
  sky: { moon: 0.15, milky: 0 },

  create() {
    const root = new THREE.Group();
    const rand = K.rng(91);
    const n = K.noise2(23);

    const raw = (x, z) => {
      const [u, v] = toUV(x, z);
      // Land favors +u (right) and -v (away); lagoon toward camera-left
      const shore = -1.05 + 0.52 * u + 0.22 * Math.sin(u * 0.85 + 0.3) + (n(x * 0.4, z * 0.4) - 0.5) * 0.5;
      const d = shore - v;
      let h = d < 0 ? Math.max(-0.08 + d * 0.5, -1.15) : 0.08 + Math.min(d, 1.4) * 0.28 + Math.max(d - 2.6, 0) * 0.12;
      h += bump(x, z, HEAD, 1.7) * 1.15;
      h += bump(x, z, GARDEN, 2.6) * 0.6;
      h += bump(x, z, toXZ(-5.5, -5.0), 2.4) * 0.55;
      h += (n(x * 0.55 + 20, z * 0.55) - 0.5) * 0.26 * K.smoothstep(0, 1, d);
      return h;
    };
    const padHome = raw(...HOME), padHead = raw(...HEAD), padGarden = raw(...GARDEN);
    const height = (x, z) => {
      let h = raw(x, z);
      h += (padHome - h) * (1 - K.smoothstep(1.4, 2.1, Math.hypot(x - HOME[0], z - HOME[1])));
      h += (padHead - h) * (1 - K.smoothstep(0.65, 1.2, Math.hypot(x - HEAD[0], z - HEAD[1])));
      h += (padGarden - h) * (1 - K.smoothstep(1.7, 2.5, Math.hypot(x - GARDEN[0], z - GARDEN[1])));
      return h;
    };

    const T = K.terrain({
      size: SIZE, cells: CELLS, step: STEP, base: BASE, height,
      top(x, z, h, c) {
        if (h < WATER - 0.05) return c.set(h < -0.85 ? '#c4a878' : '#e0c898');
        if (h < 0.3) return c.set('#efe0b8');
        if (pathDist(x, z) < 0.38) return c.set('#d2b890');
        if (h > 1.55 && n(x * 1.2, z * 1.2) > 0.62) return c.set('#9aa0a8');
        const t = n(x * 0.85 + 2, z * 0.85);
        return c.set(t > 0.64 ? '#7fd860' : t < 0.34 ? '#4f9a3e' : '#63c050');
      },
      side(x, z, y, h, outer, c) {
        if (h - y < 0.11 && h >= 0.3) return c.set('#4f9a3e');
        if (h < 0.3 && h - y < 0.45) return c.set('#d4b985');
        if (y > -1.0) return c.set(Math.floor(y / 0.55) % 2 ? '#8e6444' : '#7a5236');
        return c.set(Math.floor(y / 0.55) % 2 ? '#5c6578' : '#4a5160');
      },
    });
    root.add(T.mesh);
    const ground = T.heightAt;
    const isLand = (x, z) => ground(x, z) > WATER + 0.18;

    root.add(
      K.water({
        size: SIZE,
        level: WATER,
        heightAt: ground,
        base: BASE,
        edgeCells: CELLS,
        shallow: '#7af5e4',
        deep: '#2a88a8',
        foam: '#f7fffc',
        deepAt: 0.55,
        wall: ['#9af5ea', '#1f6a90'],
        reflect: 0.12,
      }),
    );
    root.add(edgeFoam(SIZE, WATER, ground, BASE));

    // Cottage + windmill (soft blue-wood like some keyframes)
    const home = K.cottage({ roof: '#c8433a', wall: '#c9d8e4', w: 2.15, d: 1.7, h: 1.1 });
    home.group.position.set(HOME[0], ground(...HOME), HOME[1]);
    root.add(home.group);
    const mill = windmillAddon(rand);
    mill.position.copy(home.group.position);
    mill.rotation.y = -1.15;
    mill.position.x += 0.15;
    mill.position.z += 0.25;
    root.add(mill);
    const lights = [];
    for (const p of home.lights) lights.push(K.lampLight(root, p.clone().add(home.group.position)));
    root.add(K.smoke(home.smoke.clone().add(home.group.position)));

    // Lighthouse on right spit
    const lh = K.lighthouse({ h: 3.65, r: 0.5 });
    lh.group.position.set(HEAD[0], ground(...HEAD), HEAD[1]);
    root.add(lh.group);
    lights.push(K.lampLight(root, lh.lamp.clone().add(lh.group.position), { color: '#ffe08a', power: 4.2, distance: 6.5 }));

    // Rocky base around lighthouse
    const rockMat = toon('#ffffff', { vertexColors: true, noise: 0.22, noiseScale: 5 });
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 1.4 + 0.4;
      const rr = 0.85 + (i % 3) * 0.18;
      const x = HEAD[0] + Math.cos(ang) * rr;
      const z = HEAD[1] + Math.sin(ang) * rr;
      const m = K.mesh(K.rockGeometry(rand, 0.28 + rand() * 0.22), rockMat);
      m.position.set(x, Math.max(ground(x, z), WATER - 0.05), z);
      m.rotation.y = rand() * Math.PI;
      root.add(m);
    }

    // Pier into lagoon + gazebo + boat
    root.add(K.pier({ x0: Math.min(PIER_X0, PIER_X1), x1: Math.max(PIER_X0, PIER_X1), z: PIER_Z, deck: 0.4, width: 1.05 }));
    const pierMidX = (PIER_X0 + PIER_X1) / 2;
    const pierRoof = K.mesh(new THREE.BoxGeometry(1.55, 0.08, 1.2), toon('#2a2e38'));
    pierRoof.position.set(pierMidX + 0.35, 0.4 + 0.9, PIER_Z);
    root.add(pierRoof);
    for (const [dx, dz] of [
      [-0.55, -0.45],
      [0.55, -0.45],
      [-0.55, 0.45],
      [0.55, 0.45],
    ]) {
      const post = K.mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), toon('#6a4630'));
      post.position.set(pierMidX + 0.35 + dx, 0.4 + 0.45, PIER_Z + dz);
      root.add(post);
    }
    const boat = K.boat({ hull: '#a86a40' });
    boat.position.set(pierMidX + 1.15, WATER + 0.02, PIER_Z + 1.05);
    boat.rotation.y = -0.55;
    boat.scale.setScalar(1.15);
    root.add(boat);
    for (const [x, z] of [
      [pierMidX - 1.4, PIER_Z + 0.55],
      [Math.max(PIER_X0, PIER_X1) - 0.3, PIER_Z - 0.55],
    ]) {
      const lp = K.lampPost({});
      lp.group.position.set(x, Math.max(ground(x, z), 0.4), z);
      root.add(lp.group);
      lights.push(K.lampLight(root, lp.light.clone().add(lp.group.position), { power: 2.2, distance: 3.8 }));
    }

    root.add(gardenPlots(rand, ground));

    // Dense coral field in shallow lagoon (keyframes: magenta/orange/teal plates)
    const coralColors = ['#c44f9a', '#e07050', '#9b4fc4', '#f0a050', '#5ec4b8', '#d45f8a', '#ff6fa8', '#7ad0c8'];
    const coralGeos = coralColors.map((col, i) => coralPlate(rand, { s: 0.95 + (i % 4) * 0.18, color: col }));
    let corals = 0;
    for (let tries = 0; tries < 1800 && corals < 64; tries++) {
      // sample UV in lagoon: negative-to-mid u, positive v (toward camera)
      const u = -2.0 + rand() * 6.0;
      const v = 0.2 + rand() * 5.4;
      const [x, z] = toXZ(u, v);
      const h = ground(x, z);
      if (h > -0.05 || h < -1.25) continue;
      if (Math.abs(x) > SIZE / 2 - 0.9 || Math.abs(z) > SIZE / 2 - 0.9) continue;
      if (Math.hypot(x - HEAD[0], z - HEAD[1]) < 1.6) continue;
      const m = K.mesh(coralGeos[corals % coralGeos.length], toon('#ffffff', { vertexColors: true, noise: 0.12, noiseScale: 4 }), { cast: true, receive: true });
      m.position.set(x, h + 0.04, z);
      m.rotation.y = rand() * Math.PI;
      m.scale.setScalar(1.05 + rand() * 0.85);
      root.add(m);
      corals++;
    }

    // Hero reef mounds (must read at pixel size 3–4)
    const heroSpots = [
      [-0.3, 2.5, 2.8, '#c44f9a'],
      [1.2, 3.2, 2.6, '#e07050'],
      [0.4, 3.8, 2.5, '#9b4fc4'],
      [2.0, 2.4, 2.2, '#f0a050'],
      [-1.4, 3.0, 2.3, '#d45f8a'],
      [2.6, 3.6, 2.0, '#5ec4b8'],
      [0.9, 2.0, 2.1, '#ff6fa8'],
      [-0.8, 3.8, 2.0, '#e88a40'],
      [1.8, 4.2, 1.9, '#b45fd0'],
      [3.2, 2.8, 1.8, '#68d0c0'],
    ];
    for (const [u, v, s, col] of heroSpots) {
      const [x, z] = toXZ(u, v);
      const m = K.mesh(coralPlate(rand, { s, color: col }), toon('#ffffff', { vertexColors: true, noise: 0.08, noiseScale: 3 }));
      // pin near surface so reef reads through shallow water
      m.position.set(x, -0.12 - rand() * 0.08, z);
      m.rotation.y = rand() * Math.PI;
      root.add(m);
      // secondary plate slightly offset
      const m2 = K.mesh(coralPlate(rand, { s: s * 0.55, color: col }), toon('#ffffff', { vertexColors: true, noise: 0.08, noiseScale: 3 }));
      m2.position.set(x + (rand() - 0.5) * 0.7, -0.18, z + (rand() - 0.5) * 0.7);
      m2.rotation.y = rand() * Math.PI;
      root.add(m2);
    }

    // Fish + large silhouette
    const fish = [];
    const fishMat = toon('#f2e6a0', { noise: 0.05 });
    for (let i = 0; i < 16; i++) {
      const f = K.mesh(new THREE.SphereGeometry(0.07, 5, 4), fishMat, { cast: false, receive: false });
      f.scale.set(1.7, 0.7, 0.9);
      const u = 0.2 + rand() * 4.2, v = 1.0 + rand() * 3.2;
      const [x, z] = toXZ(u, v);
      f.position.set(x, -0.32 - rand() * 0.35, z);
      f.userData = { u0: u, v0: v, phase: rand() * Math.PI * 2, amp: 0.45 + rand() * 0.55 };
      root.add(f);
      fish.push(f);
    }
    const ray = K.mesh(new THREE.SphereGeometry(0.24, 6, 4), toon('#2a3540'), { cast: false, receive: false });
    ray.scale.set(2.4, 0.32, 1.5);
    {
      const [x, z] = toXZ(2.0, 2.8);
      ray.position.set(x, -0.58, z);
    }
    root.add(ray);

    // Shore rocks
    for (const [u, v, s] of [
      [3.8, 2.6, 0.42],
      [4.6, 3.2, 0.35],
      [2.2, 3.6, 0.3],
      [-0.5, 4.0, 0.38],
      [0.8, 3.2, 0.28],
      [5.8, 0.6, 0.4],
    ]) {
      const [x, z] = toXZ(u, v);
      const m = K.mesh(K.rockGeometry(rand, s), rockMat);
      m.position.set(x, Math.max(ground(x, z), WATER - s * 0.28), z);
      m.rotation.y = rand() * Math.PI;
      root.add(m);
    }

    // Palms — prioritize beach strip and near cottage
    const palmGeos = [0, 1, 2, 3, 4].map((i) => palmGeometry(rand, { h: 3.0 + i * 0.32 }));
    const palmMat = toon('#ffffff', { vertexColors: true, noise: 0.12, noiseScale: 3 });
    const clear = (x, z) =>
      pathDist(x, z) > 0.65 &&
      Math.hypot(x - HOME[0], z - HOME[1]) > 1.85 &&
      Math.hypot(x - HEAD[0], z - HEAD[1]) > 1.35 &&
      Math.hypot(x - GARDEN[0], z - GARDEN[1]) > 2.0 &&
      Math.abs(x) < SIZE / 2 - 0.55 &&
      Math.abs(z) < SIZE / 2 - 0.55;

    const plantPalm = (x, z, s = 1) => {
      const h = ground(x, z);
      if (h < 0.22 || h > 1.7 || !clear(x, z)) return false;
      const t = K.mesh(palmGeos[Math.floor(rand() * palmGeos.length)], palmMat);
      t.position.set(x, h, z);
      t.rotation.y = rand() * Math.PI;
      t.scale.setScalar(s * (0.9 + rand() * 0.25));
      root.add(t);
      return true;
    };
    // Hand-placed beach palms (read as tropical)
    for (const [u, v, s] of [
      [3.2, 0.4, 1.05],
      [4.0, -0.2, 0.95],
      [2.4, -0.8, 1.1],
      [0.6, -1.6, 1.0],
      [-1.0, -2.2, 0.95],
      [5.0, 0.2, 0.88],
      [-2.8, -2.8, 1.0],
      [1.8, 0.6, 0.92],
    ]) {
      const [x, z] = toXZ(u, v);
      plantPalm(x, z, s);
    }
    let palms = 0;
    for (let tries = 0; tries < 600 && palms < 10; tries++) {
      const x = (rand() - 0.5) * SIZE * 0.82;
      const z = (rand() - 0.5) * SIZE * 0.82;
      if (plantPalm(x, z)) palms++;
    }

    const bushGeos = [0, 1, 2].map(() => K.bushGeometry(rand, { r: 0.45 + rand() * 0.22, blobs: 3, leaf: '#4d9f45' }));
    for (let tries = 0, b = 0; tries < 400 && b < 18; tries++) {
      const x = (rand() - 0.5) * SIZE, z = (rand() - 0.5) * SIZE;
      const h = ground(x, z);
      if (h < 0.4 || !clear(x, z)) continue;
      const m = K.mesh(bushGeos[b % 3], palmMat);
      m.position.set(x, h, z);
      root.add(m);
      b++;
    }

    root.add(
      K.grass(rand, 2400, (r) => {
        const x = (r() - 0.5) * SIZE * 0.98, z = (r() - 0.5) * SIZE * 0.98;
        const h = ground(x, z);
        if (h < 0.3 || pathDist(x, z) < 0.4) return null;
        if (Math.hypot(x - HOME[0], z - HOME[1]) < 1.3 || Math.hypot(x - HEAD[0], z - HEAD[1]) < 0.75) return null;
        return [x, h, z];
      }, ['#78cb5b', '#68b94f', '#8bd865', '#5caa47']),
    );
    root.add(
      K.flowers(rand, 160, (r) => {
        const x = (r() - 0.5) * SIZE * 0.88, z = (r() - 0.5) * SIZE * 0.88;
        const h = ground(x, z);
        if (h < 0.42 || pathDist(x, z) < 0.48) return null;
        return [x, h, z];
      }),
    );

    // Headland fence
    const fencePts = [];
    for (let a = -0.5; a <= 2.4; a += 0.4) fencePts.push([HEAD[0] + Math.cos(a + 0.2) * 1.15, HEAD[1] + Math.sin(a + 0.2) * 1.15]);
    root.add(K.fence(fencePts, ground));

    const info = { size: SIZE, top: T.max, bottom: BASE, surfaceAt: (x, z) => Math.max(ground(x, z), WATER), isLand };

    let beamForced = false;
    let beam = 0;
    return {
      root,
      info,
      actions: [
        {
          id: 'beam',
          label: 'Lighthouse',
          icon: ['.........', '#...#....', '.#..#....', '..#.#....', '#######..', '..#.#....', '.#..#....', '#...#....', '.........'],
          run: () => {
            beamForced = !beamForced;
          },
          active: () => beamForced,
        },
      ],
      update(t, dt, env) {
        K.updateLamps(lights, env);
        beam += ((beamForced ? 1 : env.lamps) - beam) * (1 - Math.exp(-dt * 3));
        if (lh.beam?.material?.uniforms?.uOn) {
          lh.beam.rotation.y = t * (0.8 + beam * 0.4);
          lh.beam.material.uniforms.uOn.value = beam;
        }
        if (mill.userBlades && dt > 0) mill.userBlades.rotation.z = t * 0.7;
        for (const f of fish) {
          const { u0, v0, phase, amp } = f.userData;
          const u = u0 + Math.sin(t * 0.7 + phase) * amp;
          const v = v0 + Math.cos(t * 0.55 + phase * 1.3) * amp * 0.45;
          const [x, z] = toXZ(u, v);
          f.position.x = x;
          f.position.z = z;
          f.position.y = -0.3 - 0.08 * Math.sin(t * 2 + phase);
          f.rotation.y = Math.atan2(Math.cos(t * 0.7 + phase) * amp, 0.05);
        }
        ray.position.x += Math.sin(t * 0.25) * 0.002;
        ray.position.z += Math.cos(t * 0.22) * 0.002;
      },
    };
  },
};
