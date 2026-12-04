import { useEffect, useRef, useState } from 'react';
import { Gem } from './Brand';

// Tamaño y centro de la gema en pantalla (lo usan el lienzo y el SVG).
const geo = (w, h) => {
  const S = Math.round(Math.min(w * 0.42, h * 0.3, 260));
  return { S, cy: h / 2 - S * 0.38 };
};

// Intro: brasas que suben, se juntan en la gema, la gema se enciende y aparece el nombre.
export default function Intro({ onDone }) {
  const canvas = useRef(null);
  const [phase, setPhase] = useState(0); // 0 brasas, 1 gema, 2 nombre, 3 salida
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setPhase(3);
    setTimeout(onDone, 750);
  };

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Puntos de destino: el contorno de la gema, centrado donde está el SVG.
    const gemPts = [[32, 8], [54, 26], [32, 56], [10, 26]];
    const targets = [];
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = gemPts[i];
      const [bx, by] = gemPts[(i + 1) % 4];
      for (let t = 0; t < 1; t += 1 / 30) targets.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
    }
    const N = Math.min(240, targets.length * 2);
    const parts = Array.from({ length: N }, (_, i) => ({
      x: Math.random() * w,
      y: h + Math.random() * h * 0.6,
      t: targets[i % targets.length],
      s: 0.6 + Math.random() * 1.8,
      d: Math.random() * 500,
      wob: Math.random() * Math.PI * 2,
    }));
    const start = performance.now();
    let raf;
    const loop = (now) => {
      const el = now - start;
      ctx.clearRect(0, 0, w, h);
      const { S, cy } = geo(w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        const k = Math.max(0, Math.min(1, (el - p.d) / 1300));
        const e = 1 - Math.pow(1 - k, 3);
        const tx = w / 2 + ((p.t[0] - 32) * S) / 64;
        const ty = cy + ((p.t[1] - 32) * S) / 64;
        const x = p.x + (tx - p.x) * e + Math.sin(el / 300 + p.wob) * 6 * (1 - e);
        const y = p.y + (ty - p.y) * e;
        const fade = el > 1500 ? Math.max(0, 1 - (el - 1500) / 600) : 1;
        const r = p.s * (1.4 - e * 0.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
        g.addColorStop(0, `rgba(255,214,120,${0.95 * fade})`);
        g.addColorStop(0.35, `rgba(255,110,30,${0.55 * fade})`);
        g.addColorStop(1, 'rgba(255,60,10,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (el < 2400 && !done.current) raf = requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(loop);
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 1700);
    const t3 = setTimeout(finish, 3500);
    const key = (e) => (e.key === 'Escape' || e.key === 'Enter') && finish();
    window.addEventListener('keydown', key);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const G = geo(window.innerWidth, window.innerHeight);
  return (
    <div className={`intro p${phase}`} role="dialog" aria-label="Brasalia">
      <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
      <div className="intro-center" style={{ '--S': `${G.S}px`, '--cy': `${G.cy}px` }}>
        <div className="intro-gem">
          <Gem size={G.S} id="intro" draw />
          <span className="intro-flare" aria-hidden="true" />
        </div>
        <div className="intro-word" aria-label="Brasalia">
          {'BRASALIA'.split('').map((ch, i) => (
            <span key={i} style={{ '--i': i }} aria-hidden="true">
              {ch}
            </span>
          ))}
        </div>
        <div className="intro-tag">Páginas que venden · Sites that sell</div>
      </div>
      <button className="intro-skip" onClick={finish}>
        Saltar
      </button>
    </div>
  );
}
