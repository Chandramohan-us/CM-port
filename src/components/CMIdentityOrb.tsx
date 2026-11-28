import { useEffect, useRef, useState } from 'react';
import { Braces, Cpu, Database, Sparkles, Terminal, Workflow } from 'lucide-react';

/**
 * Interactive 3D-inspired CM spatial identity centerpiece.
 * Combines a fine HTML5 Canvas orbital particle lattice with layered geometric rings,
 * pointer-responsive 3D perspective tilt, and minimal orbiting technology symbols.
 */
export function CMIdentityOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    interface Particle {
      angle: number;
      radiusFactor: number;
      speed: number;
      size: number;
      opacity: number;
      eccentricity: number;
      color: string;
    }

    const palette = ['#38BDF8', '#22D3EE', '#8B5CF6', '#F8FAFC'];
    const particles: Particle[] = Array.from({ length: 46 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 46 + Math.random() * 0.4,
      radiusFactor: 0.24 + (i % 7) * 0.036 + Math.random() * 0.03,
      speed: (0.002 + Math.random() * 0.003) * (i % 2 === 0 ? 1 : -0.75),
      size: 1.1 + Math.random() * 1.6,
      opacity: 0.25 + Math.random() * 0.55,
      eccentricity: 0.82 + (i % 3) * 0.09,
      color: palette[i % palette.length],
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const baseR = Math.min(width, height);

      // Subtle atmospheric radial focus behind CM core
      const glow = ctx.createRadialGradient(cx, cy, baseR * 0.04, cx, cy, baseR * 0.48);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.20)');
      glow.addColorStop(0.45, 'rgba(34, 211, 238, 0.07)');
      glow.addColorStop(0.75, 'rgba(139, 92, 246, 0.04)');
      glow.addColorStop(1, 'rgba(7, 11, 20, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Fine orbital particles and proximity filaments
      const coords: { x: number; y: number }[] = [];
      for (const p of particles) {
        if (!reducedMotion) {
          p.angle += p.speed;
        }
        const r = baseR * p.radiusFactor;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r * p.eccentricity;
        coords.push({ x, y });

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      }

      // Subtle synaptic connections between nearby orbital nodes
      ctx.lineWidth = 0.7;
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].x - coords[j].x;
          const dy = coords[i].y - coords[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < baseR * 0.14) {
            ctx.beginPath();
            ctx.moveTo(coords[i].x, coords[i].y);
            ctx.lineTo(coords[j].x, coords[j].y);
            ctx.strokeStyle = '#38BDF8';
            ctx.globalAlpha = (1 - dist / (baseR * 0.14)) * 0.18;
            ctx.stroke();
          }
        }
      }

      // Subtle sweeping orbital energy arc
      const sweepAngle = reducedMotion ? 0.6 : (time * 0.00055) % (Math.PI * 2);
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.34, sweepAngle, sweepAngle + 1.1);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.41, -sweepAngle * 0.7, -sweepAngle * 0.7 + 0.85);
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 10 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const orbitalSymbols = [
    { Icon: Sparkles, label: 'LLMs', pos: 'top-6 left-1/2 -translate-x-1/2' },
    { Icon: Workflow, label: 'Automation', pos: 'top-[22%] right-5 sm:right-8' },
    { Icon: Database, label: 'RAG', pos: 'bottom-[22%] right-5 sm:right-8' },
    { Icon: Braces, label: 'Web', pos: 'bottom-6 left-1/2 -translate-x-1/2' },
    { Icon: Cpu, label: 'AI & ML', pos: 'bottom-[22%] left-5 sm:left-8' },
    { Icon: Terminal, label: 'Prompts', pos: 'top-[22%] left-5 sm:left-8' },
  ];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[380px] sm:min-h-[440px] lg:min-h-[500px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1422]/75"
      style={{ perspective: '1000px' }}
      aria-label="Interactive CM Generative AI identity emblem"
    >
      {/* Subtle architectural coordinate crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(56,189,248,0.14) 0%, transparent 62%)',
        }}
      />

      {/* High-DPI particle orbital canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* 3D Tiltable Core Assembly */}
      <div
        className="relative flex h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] items-center justify-center transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer precision orbital rings */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="200"
            cy="200"
            r="176"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle
            cx="200"
            cy="200"
            r="138"
            stroke="#22D3EE"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="102"
            stroke="#8B5CF6"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="10 6"
          />
          {/* Subtle calibration ticks */}
          <line x1="200" y1="16" x2="200" y2="30" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="200" y1="370" x2="200" y2="384" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="16" y1="200" x2="30" y2="200" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="370" y1="200" x2="384" y2="200" stroke="#38BDF8" strokeOpacity="0.45" />
        </svg>

        {/* Central Elevated CM Core */}
        <div
          className="relative flex h-40 w-40 sm:h-44 sm:w-44 flex-col items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#070B14]/92 shadow-[0_0_55px_rgba(56,189,248,0.18)]"
          style={{ transform: 'translateZ(26px)' }}
        >
          <svg
            viewBox="0 0 120 72"
            className="h-14 w-24 sm:h-16 sm:w-28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M46 18.5C42.2 14.8 37.3 13 31.6 13C19.8 13 11 22.8 11 36C11 49.2 19.8 59 31.6 59C37.5 59 42.5 57 46.2 53.2"
              stroke="#F8FAFC"
              strokeWidth="6.2"
              strokeLinecap="round"
            />
            <path
              d="M58 58V14L81 44.5L104 14V58"
              stroke="url(#cm-hero-grad)"
              strokeWidth="6.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="cm-hero-grad" x1="58" y1="14" x2="104" y2="58" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="0.65" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
          <span className="mt-1 font-mono text-[11px] tracking-[0.22em] text-[#94A3B8]">
            GEN AI · ML
          </span>
        </div>

        {/* Minimal Orbiting Technology Nodes */}
        {orbitalSymbols.map(({ Icon, label, pos }) => (
          <div
            key={label}
            className={`absolute ${pos} flex items-center gap-1.5 rounded-lg border border-slate-800/90 bg-[#070B14]/90 px-2.5 py-1.5 text-[11px] font-medium text-[#94A3B8] shadow-md transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC]`}
            style={{ transform: 'translateZ(18px)' }}
          >
            <Icon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span className="whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>

      {/* Subtle corner coordinates */}
      <div className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] text-[#94A3B8]/70">
        Trichy, India
      </div>
      <div className="pointer-events-none absolute bottom-4 right-5 font-mono text-[11px] text-[#94A3B8]/70">
        CM · Identity
      </div>
    </div>
  );
}
