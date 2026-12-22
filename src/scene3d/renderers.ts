import type { SceneMode } from '../core/hubs';

interface DrawCtx {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  mx: number;
  my: number;
  lite: boolean;
}

const project3D = (x: number, y: number, z: number, w: number, h: number, fov = 420) => {
  const scale = fov / (fov + z);
  return { sx: w * 0.5 + x * scale, sy: h * 0.5 + y * scale, scale };
};

const drawParticles = (d: DrawCtx, color: string, count: number) => {
  const { ctx, w, h, t, mx, my } = d;
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const seed = i * 137.508;
    const x = ((Math.sin(seed + t * 0.14) * 0.5 + 0.5) * w + mx * (i % 5) * 3) % w;
    const y = ((Math.cos(seed * 1.3 + t * 0.11) * 0.5 + 0.5) * h + my * (i % 5) * 3) % h;
    const r = (i % 3) * 0.65 + 0.6;
    ctx.globalAlpha = 0.22 + (Math.sin(t * 2 + i) * 0.5 + 0.5) * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

// 1. HERO ONLY — Iridescent Chrome Torus Ring
const drawHeroTorus = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my, lite } = d;
  const grad = ctx.createRadialGradient(w * 0.58, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.65);
  grad.addColorStop(0, 'rgba(74, 255, 138, 0.20)');
  grad.addColorStop(0.5, 'rgba(18, 46, 36, 0.25)');
  grad.addColorStop(1, 'rgba(5, 5, 7, 1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const cx = w * (w < 768 ? 0.5 : 0.66) + mx * 24;
  const cy = h * 0.46 + my * 18;
  const R = Math.min(w, h) * 0.23;
  const segs = lite ? 38 : 72;

  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2 + t * 0.45;
    const px = Math.cos(a) * R;
    const py = Math.sin(a) * R * (0.45 + Math.sin(t * 0.4) * 0.08);
    const pz = Math.sin(a) * R * 0.5;
    const p = project3D(px, py, pz + 240, w, h, 460);
    const hue = 135 + Math.sin(a * 2 + t) * 35;
    ctx.fillStyle = `hsla(${hue}, 95%, 68%, ${0.28 + (p.scale * 0.45)})`;
    ctx.beginPath();
    ctx.arc(cx - w * 0.5 + p.sx, cy - h * 0.5 + p.sy, 4.5 + p.scale * 9, 0, Math.PI * 2);
    ctx.fill();
  }
  drawParticles(d, '#4aff8a', lite ? 24 : 58);
};

// 2. TUNNEL — Floating Glass Frames
const drawGlassTunnel = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my, lite } = d;
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.4, 10, w * 0.5, h * 0.5, w * 0.7);
  grad.addColorStop(0, 'rgba(177, 109, 255, 0.24)');
  grad.addColorStop(1, 'rgba(5, 5, 7, 1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const count = lite ? 5 : 9;
  for (let i = 0; i < count; i++) {
    const z = ((i * 120 + t * 90) % 1080) - 100;
    const scale = 320 / (320 + z);
    const fw = w * 0.62 * scale;
    const fh = h * 0.58 * scale;
    const ox = w * 0.5 + mx * (1 - scale) * 45;
    const oy = h * 0.5 + my * (1 - scale) * 35;
    ctx.strokeStyle = i % 2 === 0 ? `rgba(177,109,255,${scale * 0.45})` : `rgba(44,243,255,${scale * 0.35})`;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(ox - fw * 0.5, oy - fh * 0.5, fw, fh);
  }
  drawParticles(d, '#b16dff', lite ? 20 : 48);
};

// 3. ATLAS — Constellation Role Graph
const drawAtlasGraph = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my, lite } = d;
  ctx.fillStyle = '#07060d';
  ctx.fillRect(0, 0, w, h);

  const nodes = lite ? 14 : 26;
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < nodes; i++) {
    const a = (i / nodes) * Math.PI * 2 + t * 0.14;
    const r = Math.min(w, h) * (0.16 + ((i * 29) % 10) * 0.032);
    pts.push({
      x: w * 0.5 + Math.cos(a) * r * 1.35 + mx * 20,
      y: h * 0.5 + Math.sin(a * 1.15) * r * 0.85 + my * 16
    });
  }
  ctx.strokeStyle = 'rgba(177, 109, 255, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (dist < 155) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }
  for (let i = 0; i < pts.length; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#b16dff' : i % 3 === 1 ? '#2cf3ff' : '#4aff8a';
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
};

// 4. ROADMAPS — Ascending Skill-Tree Lattice
const drawSkillLattice = (d: DrawCtx) => {
  const { ctx, w, h, t, lite } = d;
  ctx.fillStyle = '#05080d';
  ctx.fillRect(0, 0, w, h);

  const cols = lite ? 8 : 14;
  ctx.strokeStyle = 'rgba(44, 243, 255, 0.22)';
  ctx.lineWidth = 1;
  for (let r = 0; r < 6; r++) {
    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * w;
      const y = h * 0.85 - r * (h * 0.13) + Math.sin(c * 0.7 + t + r) * 14;
      if (c === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  drawParticles(d, '#2cf3ff', lite ? 18 : 42);
};

// 5. STUDIO — Water Floor + Light-Beam Cage + Faceted Crystal Core
const drawCrystalCore = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my, lite } = d;
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#040908');
  bg.addColorStop(0.65, '#071412');
  bg.addColorStop(1, '#030505');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Rippling floor
  const floorY = h * 0.74;
  ctx.strokeStyle = 'rgba(74,255,138,0.16)';
  for (let i = 0; i < (lite ? 5 : 9); i++) {
    ctx.beginPath();
    const ry = floorY + i * 24;
    for (let x = 0; x <= w; x += 28) {
      const y = ry + Math.sin(x * 0.018 + t * 2 + i) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Vertical light-beam cage
  const beams = lite ? 6 : 12;
  ctx.strokeStyle = 'rgba(44,243,255,0.14)';
  for (let i = 0; i < beams; i++) {
    const a = (i / beams) * Math.PI * 2 + t * 0.2;
    const x = w * 0.5 + Math.cos(a) * Math.min(w, h) * 0.34;
    ctx.beginPath();
    ctx.moveTo(x, h * 0.08);
    ctx.lineTo(x, floorY + 20);
    ctx.stroke();
  }

  // Faceted floating crystal octahedron
  const cx = w * 0.5 + mx * 22;
  const cy = h * 0.44 + Math.sin(t * 1.4) * 14 + my * 14;
  const size = Math.min(w, h) * 0.16;
  const top = { x: cx, y: cy - size * 1.25 };
  const bot = { x: cx, y: cy + size * 1.25 };
  const ring = [0, 1, 2, 3].map((i) => {
    const a = (i * Math.PI) / 2 + t * 0.7;
    return { x: cx + Math.cos(a) * size * 0.9, y: cy + Math.sin(a) * size * 0.3 };
  });
  ctx.strokeStyle = '#4aff8a';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    const next = ring[(i + 1) % 4];
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(ring[i].x, ring[i].y);
    ctx.lineTo(bot.x, bot.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ring[i].x, ring[i].y);
    ctx.lineTo(next.x, next.y);
    ctx.stroke();
  }
  drawParticles(d, '#4aff8a', lite ? 16 : 36);
};

// 6. ARENA — 4D→3D Wireframe Tesseract Hypercube
const drawTesseract = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my } = d;
  ctx.fillStyle = '#04060b';
  ctx.fillRect(0, 0, w, h);

  const verts: number[][] = [];
  for (let i = 0; i < 16; i++) {
    verts.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1
    ]);
  }
  const cosA = Math.cos(t * 0.45);
  const sinA = Math.sin(t * 0.45);
  const cosB = Math.cos(t * 0.3);
  const sinB = Math.sin(t * 0.3);
  const size = Math.min(w, h) * 0.19;

  const projected = verts.map(([x, y, z, ww]) => {
    const x1 = x * cosA - ww * sinA;
    const w1 = x * sinA + ww * cosA;
    const y1 = y * cosB - z * sinB;
    const z1 = y * sinB + z * cosB;
    const wScale = 2.4 / (2.4 - w1 * 0.55);
    const p = project3D(x1 * wScale * size + mx * 18, y1 * wScale * size + my * 18, z1 * wScale * size + 300, w, h, 460);
    return p;
  });

  ctx.strokeStyle = 'rgba(44, 243, 255, 0.42)';
  ctx.lineWidth = 1.25;
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      const diff = i ^ j;
      if (diff === 1 || diff === 2 || diff === 4 || diff === 8) {
        ctx.beginPath();
        ctx.moveTo(projected[i].sx, projected[i].sy);
        ctx.lineTo(projected[j].sx, projected[j].sy);
        ctx.stroke();
      }
    }
  }
};

// 7. PREP BRIDGE — Double-Helix Neural Data Strand
const drawDoubleHelix = (d: DrawCtx) => {
  const { ctx, w, h, t, lite } = d;
  ctx.fillStyle = '#08050d';
  ctx.fillRect(0, 0, w, h);

  const steps = lite ? 24 : 44;
  for (let i = 0; i < steps; i++) {
    const u = i / steps;
    const x = u * w;
    const phase = u * Math.PI * 5 + t * 1.4;
    const amp = Math.min(h * 0.2, 130);
    const y1 = h * 0.5 + Math.sin(phase) * amp;
    const y2 = h * 0.5 - Math.sin(phase) * amp;

    ctx.strokeStyle = 'rgba(177, 109, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();

    ctx.fillStyle = '#b16dff';
    ctx.beginPath();
    ctx.arc(x, y1, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2cf3ff';
    ctx.beginPath();
    ctx.arc(x, y2, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
};

// 8. RESUME — Calm Architectural Blueprint Glass Planes
const drawBlueprintPlanes = (d: DrawCtx) => {
  const { ctx, w, h, t } = d;
  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 212, 121, 0.12)';
  ctx.lineWidth = 1;
  const step = 48;
  const shift = (t * 8) % step;
  for (let x = -step; x < w + step; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + shift, 0);
    ctx.lineTo(x + shift, h);
    ctx.stroke();
  }
  for (let y = -step; y < h + step; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + shift * 0.5);
    ctx.lineTo(w, y + shift * 0.5);
    ctx.stroke();
  }
  drawParticles(d, '#ffd479', 18);
};

// 9. RADAR — Orbital Gyroscope Sphere + Live Sweep Pulse
const drawRadarGyro = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my } = d;
  ctx.fillStyle = '#040806';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5 + mx * 16;
  const cy = h * 0.5 + my * 16;
  const R = Math.min(w, h) * 0.34;

  for (let i = 1; i <= 4; i++) {
    ctx.strokeStyle = `rgba(74, 255, 138, ${0.12 + i * 0.05})`;
    ctx.beginPath();
    ctx.arc(cx, cy, (R / 4) * i, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sweep wedge
  const angle = t * 1.15;
  const sweepGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, R);
  sweepGrad.addColorStop(0, 'rgba(74, 255, 138, 0.28)');
  sweepGrad.addColorStop(1, 'rgba(74, 255, 138, 0.02)');
  ctx.fillStyle = sweepGrad;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, R, angle - 0.55, angle);
  ctx.closePath();
  ctx.fill();

  // Tilted gyroscope arcs
  ctx.strokeStyle = 'rgba(44, 243, 255, 0.32)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 0.85, R * 0.28, t * 0.35, 0, Math.PI * 2);
  ctx.stroke();

  // Pulse blips
  for (let i = 0; i < 6; i++) {
    const ba = i * 1.05 + 0.3;
    const br = R * (0.28 + (i % 3) * 0.24);
    const bx = cx + Math.cos(ba) * br;
    const by = cy + Math.sin(ba) * br;
    const pulse = (Math.sin(t * 3 + i) * 0.5 + 0.5) * 4 + 2.5;
    ctx.fillStyle = '#4aff8a';
    ctx.beginPath();
    ctx.arc(bx, by, pulse * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
};

// 10. GUILD — Orbiting Squad Pod Network
const drawSquadPods = (d: DrawCtx) => {
  const { ctx, w, h, t } = d;
  ctx.fillStyle = '#08050d';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const pods = 6;
  const coords: { x: number; y: number }[] = [];
  for (let i = 0; i < pods; i++) {
    const a = (i / pods) * Math.PI * 2 + t * 0.28;
    const rx = Math.min(w * 0.32, 260);
    const ry = Math.min(h * 0.26, 175);
    coords.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  }
  ctx.strokeStyle = 'rgba(177, 109, 255, 0.25)';
  coords.forEach((p, i) => {
    const n = coords[(i + 1) % pods];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(n.x, n.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  coords.forEach((p, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#b16dff' : '#4aff8a';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#ffd479';
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();
};

// 11. IDENTITY — Luminous Solar Prism Diamond Halo
const drawPrismHalo = (d: DrawCtx) => {
  const { ctx, w, h, t, mx, my } = d;
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.65);
  grad.addColorStop(0, 'rgba(255, 212, 121, 0.22)');
  grad.addColorStop(1, 'rgba(5, 5, 7, 1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5 + mx * 20;
  const cy = h * 0.46 + my * 18;
  const s = Math.min(w, h) * 0.22;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.22);
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 6);
    ctx.strokeStyle = i === 0 ? 'rgba(255,212,121,0.52)' : i === 1 ? 'rgba(74,255,138,0.32)' : 'rgba(177,109,255,0.28)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-s * 0.7, -s * 0.7, s * 1.4, s * 1.4);
  }
  ctx.restore();
  drawParticles(d, '#ffd479', 30);
};

export const renderScene = (mode: SceneMode, d: DrawCtx) => {
  switch (mode) {
    case 'hero':
      drawHeroTorus(d);
      break;
    case 'tunnel':
      drawGlassTunnel(d);
      break;
    case 'atlas':
      drawAtlasGraph(d);
      break;
    case 'roadmaps':
      drawSkillLattice(d);
      break;
    case 'studio':
      drawCrystalCore(d);
      break;
    case 'arena':
      drawTesseract(d);
      break;
    case 'prep':
      drawDoubleHelix(d);
      break;
    case 'resume':
      drawBlueprintPlanes(d);
      break;
    case 'radar':
      drawRadarGyro(d);
      break;
    case 'guild':
      drawSquadPods(d);
      break;
    case 'identity':
      drawPrismHalo(d);
      break;
  }
};
