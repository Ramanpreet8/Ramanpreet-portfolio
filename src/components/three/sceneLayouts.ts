export interface SceneLayout {
  positions: Float32Array;
  lines: Float32Array; // Pairs of (x1,y1,z1, x2,y2,z2)
}

export const SCENE_NAMES = [
  '01 · Real-Time Network',
  '02 · Schema Graph',
  '03 · Data Scatter Field',
  '04 · Security Shield',
  '05 · Bloch Sphere',
] as const;

// Deterministic pseudo-random generator for reproducible formations
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MAX_LINE_VERTICES = 240; // 120 line segments * 2 vertices

function pushLine(
  arr: Float32Array,
  idx: number,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number {
  if (idx + 6 > arr.length) return idx;
  arr[idx] = x1;
  arr[idx + 1] = y1;
  arr[idx + 2] = z1;
  arr[idx + 3] = x2;
  arr[idx + 4] = y2;
  arr[idx + 5] = z2;
  return idx + 6;
}

/**
 * Scene 1: Real-time network of glowing nodes & connecting lines (Socket.IO)
 */
function buildNetworkLayout(count: number): SceneLayout {
  const rand = mulberry32(101);
  const positions = new Float32Array(count * 3);
  const lines = new Float32Array(MAX_LINE_VERTICES * 3);

  const hubCount = 20;
  const hubs: Array<[number, number, number]> = [];
  for (let i = 0; i < hubCount; i++) {
    const theta = (i / hubCount) * Math.PI * 2 + rand() * 0.4;
    const phi = Math.acos(2 * rand() - 1);
    const r = 1.8 + rand() * 2.1;
    const x = r * Math.sin(phi) * Math.cos(theta) * 1.35;
    const y = r * Math.cos(phi) * 0.9;
    const z = r * Math.sin(phi) * Math.sin(theta) * 0.9;
    hubs.push([x, y, z]);
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }

  // Remaining particles orbit near hubs as real-time packets
  for (let i = hubCount; i < count; i++) {
    const hub = hubs[i % hubCount];
    const spread = 0.65;
    positions[i * 3] = hub[0] + (rand() - 0.5) * spread;
    positions[i * 3 + 1] = hub[1] + (rand() - 0.5) * spread;
    positions[i * 3 + 2] = hub[2] + (rand() - 0.5) * spread;
  }

  let lineIdx = 0;
  for (let i = 0; i < hubCount; i++) {
    for (let j = i + 1; j < hubCount; j++) {
      const dx = hubs[i][0] - hubs[j][0];
      const dy = hubs[i][1] - hubs[j][1];
      const dz = hubs[i][2] - hubs[j][2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 2.8) {
        lineIdx = pushLine(
          lines,
          lineIdx,
          hubs[i][0],
          hubs[i][1],
          hubs[i][2],
          hubs[j][0],
          hubs[j][1],
          hubs[j][2]
        );
      }
    }
  }

  return { positions, lines };
}

/**
 * Scene 2: Database schema graph — 4 table boxes connected by relationship lines (NutriBloom)
 */
function buildSchemaLayout(count: number): SceneLayout {
  const rand = mulberry32(202);
  const positions = new Float32Array(count * 3);
  const lines = new Float32Array(MAX_LINE_VERTICES * 3);

  // 4 PostgreSQL tables: users, user_info, meals, meal_items
  const tables = [
    { cx: -2.4, cy: 1.0, cz: 0.2, w: 1.6, h: 1.0, d: 0.7 },
    { cx: -2.4, cy: -1.1, cz: -0.2, w: 1.6, h: 1.0, d: 0.7 },
    { cx: 0.4, cy: 0.8, cz: 0.4, w: 1.6, h: 1.0, d: 0.7 },
    { cx: 2.8, cy: -0.4, cz: -0.1, w: 1.7, h: 1.1, d: 0.7 },
  ];

  // Distribute particles onto edges/faces of the 4 table boxes
  for (let i = 0; i < count; i++) {
    const t = tables[i % tables.length];
    const edge = Math.floor(rand() * 12);
    const u = rand() - 0.5;
    const hw = t.w / 2;
    const hh = t.h / 2;
    const hd = t.d / 2;

    let lx = 0;
    let ly = 0;
    let lz = 0;
    if (edge < 4) {
      lx = u * t.w;
      ly = edge % 2 === 0 ? hh : -hh;
      lz = edge < 2 ? hd : -hd;
    } else if (edge < 8) {
      lx = edge % 2 === 0 ? hw : -hw;
      ly = u * t.h;
      lz = edge < 6 ? hd : -hd;
    } else {
      lx = edge % 2 === 0 ? hw : -hw;
      ly = edge < 10 ? hh : -hh;
      lz = u * t.d;
    }

    positions[i * 3] = t.cx + lx;
    positions[i * 3 + 1] = t.cy + ly;
    positions[i * 3 + 2] = t.cz + lz;
  }

  let lineIdx = 0;
  // Draw wireframe edges for each table box
  for (const t of tables) {
    const hw = t.w / 2;
    const hh = t.h / 2;
    const hd = t.d / 2;
    const corners = [
      [t.cx - hw, t.cy - hh, t.cz - hd],
      [t.cx + hw, t.cy - hh, t.cz - hd],
      [t.cx + hw, t.cy + hh, t.cz - hd],
      [t.cx - hw, t.cy + hh, t.cz - hd],
      [t.cx - hw, t.cy - hh, t.cz + hd],
      [t.cx + hw, t.cy - hh, t.cz + hd],
      [t.cx + hw, t.cy + hh, t.cz + hd],
      [t.cx - hw, t.cy + hh, t.cz + hd],
    ];
    const boxEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    for (const [a, b] of boxEdges) {
      lineIdx = pushLine(
        lines,
        lineIdx,
        corners[a][0], corners[a][1], corners[a][2],
        corners[b][0], corners[b][1], corners[b][2]
      );
    }
  }

  // Relationship lines: users->user_info, users->meals, meals->meal_items
  const relations: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [2, 3],
  ];
  for (const [a, b] of relations) {
    lineIdx = pushLine(
      lines,
      lineIdx,
      tables[a].cx, tables[a].cy, tables[a].cz,
      tables[b].cx, tables[b].cy, tables[b].cz
    );
  }

  return { positions, lines };
}

/**
 * Scene 3: Floating scatter-point field (NYC Air Pollution analysis)
 */
function buildScatterLayout(count: number): SceneLayout {
  const rand = mulberry32(303);
  const positions = new Float32Array(count * 3);
  const lines = new Float32Array(MAX_LINE_VERTICES * 3);

  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * 6.8;
    const trendY = x * 0.28 + (rand() - 0.5) * 1.6;
    const z = (rand() - 0.5) * 3.6 + Math.sin(x * 0.9) * 0.5;
    positions[i * 3] = x;
    positions[i * 3 + 1] = trendY;
    positions[i * 3 + 2] = z;
  }

  let lineIdx = 0;
  // Subtle regression line + coordinate axes
  lineIdx = pushLine(lines, lineIdx, -3.4, -0.95, 0, 3.4, 0.95, 0);
  lineIdx = pushLine(lines, lineIdx, -3.4, -1.6, -1.5, 3.4, -1.6, -1.5);
  lineIdx = pushLine(lines, lineIdx, -3.4, -1.6, -1.5, -3.4, 1.8, -1.5);
  pushLine(lines, lineIdx, -3.4, -1.6, -1.5, -3.4, -1.6, 1.5);

  return { positions, lines };
}

/**
 * Scene 4: Wireframe shield made of particles (TTP / TEEX Cybersecurity)
 */
function buildShieldLayout(count: number): SceneLayout {
  const rand = mulberry32(404);
  const positions = new Float32Array(count * 3);
  const lines = new Float32Array(MAX_LINE_VERTICES * 3);

  // Parametric shield outline points
  const outline: Array<[number, number, number]> = [
    [0, 2.2, 0.2],
    [1.7, 1.75, 0.1],
    [1.85, 0.4, 0.0],
    [1.35, -0.9, -0.05],
    [0, -2.3, 0.15],
    [-1.35, -0.9, -0.05],
    [-1.85, 0.4, 0.0],
    [-1.7, 1.75, 0.1],
  ];

  for (let i = 0; i < count; i++) {
    const seg = i % outline.length;
    const next = (seg + 1) % outline.length;
    const t = rand();
    const inset = 0.25 + rand() * 0.75; // Fill interior lattice + perimeter
    const px = (outline[seg][0] * (1 - t) + outline[next][0] * t) * inset;
    const py = (outline[seg][1] * (1 - t) + outline[next][1] * t) * inset;
    const pz = (outline[seg][2] * (1 - t) + outline[next][2] * t) * inset + (1 - inset) * 0.45;
    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;
  }

  let lineIdx = 0;
  for (let i = 0; i < outline.length; i++) {
    const next = (i + 1) % outline.length;
    // Outer shield perimeter
    lineIdx = pushLine(
      lines,
      lineIdx,
      outline[i][0], outline[i][1], outline[i][2],
      outline[next][0], outline[next][1], outline[next][2]
    );
    // Inner shield ring
    lineIdx = pushLine(
      lines,
      lineIdx,
      outline[i][0] * 0.6, outline[i][1] * 0.6, outline[i][2] + 0.25,
      outline[next][0] * 0.6, outline[next][1] * 0.6, outline[next][2] + 0.25
    );
    // Radial rib to center apex
    lineIdx = pushLine(
      lines,
      lineIdx,
      0, 0, 0.45,
      outline[i][0], outline[i][1], outline[i][2]
    );
  }

  return { positions, lines };
}

/**
 * Scene 5: Qubit / Bloch sphere (ESP Quantum Research)
 */
function buildBlochLayout(count: number): SceneLayout {
  const positions = new Float32Array(count * 3);
  const lines = new Float32Array(MAX_LINE_VERTICES * 3);
  const radius = 2.05;

  // Fibonacci sphere distribution for clean uniform qubit shell
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }

  let lineIdx = 0;
  // Equator ring + 2 meridian rings
  const segs = 28;
  for (let i = 0; i < segs; i++) {
    const a1 = (i / segs) * Math.PI * 2;
    const a2 = ((i + 1) / segs) * Math.PI * 2;
    // Equator (XZ)
    lineIdx = pushLine(
      lines,
      lineIdx,
      Math.cos(a1) * radius, 0, Math.sin(a1) * radius,
      Math.cos(a2) * radius, 0, Math.sin(a2) * radius
    );
    // Meridian (XY)
    lineIdx = pushLine(
      lines,
      lineIdx,
      Math.cos(a1) * radius, Math.sin(a1) * radius, 0,
      Math.cos(a2) * radius, Math.sin(a2) * radius, 0
    );
  }

  // Z-axis (|0> to |1>) & tilted state vector |psi>
  lineIdx = pushLine(lines, lineIdx, 0, -radius * 1.15, 0, 0, radius * 1.15, 0);
  pushLine(lines, lineIdx, 0, 0, 0, radius * 0.65, radius * 0.72, radius * 0.25);

  return { positions, lines };
}

export function createAllSceneLayouts(particleCount: number): SceneLayout[] {
  return [
    buildNetworkLayout(particleCount),
    buildSchemaLayout(particleCount),
    buildScatterLayout(particleCount),
    buildShieldLayout(particleCount),
    buildBlochLayout(particleCount),
  ];
}
