// Canvas 2D petal field: bursts toward the camera, gathers, idle drizzle, cursor push.
// shortcut: 2D canvas with fake depth (z scales size/alpha), not instanced WebGL; swap to R3F if you need true DOF.
import { shade } from './Bouquet.jsx';

const PETAL = new Path2D('M0,-1 C0.9,-0.95 1,0.35 0,1 C-1,0.35 -0.9,-0.95 0,-1Z');
const rand = (a, b) => a + Math.random() * (b - a);

export class PetalField {
  constructor(canvas, { mobile }) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.k = mobile ? 0.4 : 1;
    this.maxIdle = mobile ? 10 : 24;
    this.p = [];
    this.idle = null;
    this.ptr = { x: -9999, y: -9999 };
    this.dark = new Map();
    this.onResize = () => this.resize();
    this.onMove = (e) => { this.ptr.x = e.clientX; this.ptr.y = e.clientY; };
    window.addEventListener('resize', this.onResize);
    window.addEventListener('pointermove', this.onMove, { passive: true });
    this.resize();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  resize() {
    this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.w = innerWidth; this.h = innerHeight;
    this.c.width = this.w * this.dpr; this.c.height = this.h * this.dpr;
  }

  back(color) {
    if (!this.dark.has(color)) this.dark.set(color, color.startsWith('#') ? shade(color, -0.28) : color);
    return this.dark.get(color);
  }

  make(x, y, color, o = {}) {
    return { x, y, z: rand(0.55, 1.3), vx: 0, vy: 0, vz: 0, g: 1, rot: rand(0, 6.28), vr: rand(-0.15, 0.15), flip: rand(0, 6.28), vf: rand(0.04, 0.16), size: rand(7, 15), color, life: 1, decay: 0, ...o };
  }

  // Explode outward and toward the viewer.
  burst(x, y, colors, count = 220, power = 1) {
    const n = Math.round(count * this.k);
    for (let i = 0; i < n; i++) {
      const a = rand(0, 6.28), sp = rand(2, 11) * power;
      this.p.push(this.make(x + rand(-40, 40), y + rand(-40, 40), colors[i % colors.length], {
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5 * power, vz: rand(0.006, 0.04) * power, vr: rand(-0.35, 0.35), decay: rand(0.004, 0.011),
      }));
    }
  }

  // Petals rush in from a ring and vanish at the centre: the next bouquet "assembles".
  gather(x, y, colors, count = 120) {
    const n = Math.round(count * this.k);
    for (let i = 0; i < n; i++) {
      const a = rand(0, 6.28), d = rand(220, 560), frames = rand(26, 40);
      this.p.push(this.make(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, colors[i % colors.length], {
        vx: (-Math.cos(a) * d) / frames, vy: (-Math.sin(a) * d * 0.8) / frames, g: 0, drag: 1, z: rand(1, 1.8), vz: -0.02, decay: 1 / frames,
      }));
    }
  }

  drizzle(colors) { this.idle = colors; }

  loop(t) {
    const { ctx, dpr } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.c.width, this.c.height);

    if (this.idle && Math.random() < 0.05 && this.p.filter((p) => p.idleP).length < this.maxIdle) {
      this.p.push(this.make(rand(0, this.w), -20, this.idle[Math.floor(Math.random() * this.idle.length)], { vx: rand(-0.4, 0.4), vy: rand(0.5, 1.2), g: 0.15, idleP: true, z: rand(0.5, 1.1) }));
    }

    const keep = [];
    for (const p of this.p) {
      const dx = p.x - this.ptr.x, dy = p.y - this.ptr.y, d2 = dx * dx + dy * dy;
      if (d2 < 19600 && d2 > 1) {
        const d = Math.sqrt(d2), f = (1 - d / 140) * 1.4;
        p.vx += (dx / d) * f; p.vy += (dy / d) * f;
      }
      const drag = p.drag ?? 0.982;
      p.vx *= drag; p.vy = p.vy * drag + 0.06 * p.z * p.g;
      if (p.idleP) { p.vx += Math.sin(t * 0.0008 + p.flip) * 0.015; p.vy = Math.min(p.vy, 1.6); }
      p.x += p.vx; p.y += p.vy; p.z += p.vz; p.rot += p.vr; p.flip += p.vf; p.life -= p.decay;
      if (p.life <= 0 || p.y > this.h + 60 || p.z > 4 || p.z < 0.2 || p.x < -200 || p.x > this.w + 200) continue;
      keep.push(p);

      const s = p.size * p.z;
      const alpha = Math.min(1, p.life * 1.6) * (p.z > 2.4 ? (4 - p.z) / 1.6 : 1);
      const fx = Math.cos(p.flip);
      ctx.fillStyle = fx < 0 ? this.back(p.color) : p.color;
      const speed = Math.abs(p.vx) + Math.abs(p.vy);
      const draw = (x, y, a) => {
        ctx.globalAlpha = a;
        const c = Math.cos(p.rot), sn = Math.sin(p.rot), sx = s * Math.max(0.15, Math.abs(fx)) * 0.85;
        ctx.setTransform(c * sx * dpr, sn * sx * dpr, -sn * s * dpr, c * s * dpr, x * dpr, y * dpr);
        ctx.fill(PETAL);
      };
      if (speed > 7) { draw(p.x - p.vx * 1.2, p.y - p.vy * 1.2, alpha * 0.18); draw(p.x - p.vx * 0.6, p.y - p.vy * 0.6, alpha * 0.32); }
      draw(p.x, p.y, alpha);
    }
    this.p = keep;
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onMove);
  }
}
