// Simple canvas confetti — no external dependency required
// Particles burst from centre of viewport

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  spin: number;
  spinV: number;
}

const COLORS = [
  '#818CF8', '#6366F1', '#EF4444', '#F59E0B',
  '#10B981', '#EC4899', '#3B82F6', '#FBBF24',
];

export function launchConfetti(x?: number, y?: number) {
  const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const cx = x ?? window.innerWidth / 2;
  const cy = y ?? window.innerHeight * 0.55;
  const COUNT = 80;

  const particles: Particle[] = Array.from({ length: COUNT }).map(() => {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 4;
    return {
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 6 + 3,
      life: 1,
      spin: Math.random() * Math.PI * 2,
      spinV: (Math.random() - 0.5) * 0.3,
    };
  });

  let frame = 0;
  const MAX_FRAMES = 90;

  function draw() {
    ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
    let alive = false;
    for (const p of particles) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25; // gravity
      p.vx *= 0.98;
      p.life -= 1 / MAX_FRAMES;
      p.spin += p.spinV;

      ctx!.save();
      ctx!.globalAlpha = Math.max(0, p.life);
      ctx!.translate(p.x, p.y);
      ctx!.rotate(p.spin);
      ctx!.fillStyle = p.color;
      ctx!.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx!.restore();
    }
    frame++;
    if (alive && frame < MAX_FRAMES * 1.5) {
      requestAnimationFrame(draw);
    } else {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
    }
  }

  draw();
}
