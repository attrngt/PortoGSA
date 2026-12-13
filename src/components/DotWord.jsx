import { useEffect, useRef } from "react";

/*
  A word drawn as a field of dots. Each dot's size follows how much of the
  letter covers its cell. The pointer pushes dots away through a damped spring
  and stirs them into a light swirl; dots pushed far from home turn to the
  accent colour, so the accent only appears while someone plays with it.
  The animation loop runs only while something moves and pauses off-screen.
*/
const DotWord = ({ word = "portfolio", ready = true, ink = "#141414", accent = "#E8471C", className = "" }) => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    if (ready) apiRef.current?.assemble();
  }, [ready]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots = [];
    let W = 0;
    let H = 0;
    let step = 8;
    let raf = 0;
    let running = false;
    let visible = true;
    let started = false; // intro has been triggered
    let introT = 0;
    let destroyed = false;
    const pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, active: false, until: 0 };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      step = Math.max(5, Math.round(W / 150));

      const off = document.createElement("canvas");
      off.width = Math.ceil(W);
      off.height = Math.ceil(H);
      const o = off.getContext("2d", { willReadFrequently: true });
      const family = '"Bricolage Grotesque Variable", sans-serif';
      o.font = `800 100px ${family}`;
      const m = o.measureText(word);
      const asc = m.actualBoundingBoxAscent || 72;
      const desc = m.actualBoundingBoxDescent || 22;
      const fs = Math.min((W * 0.97) / m.width, (H * 0.94) / (asc + desc)) * 100;
      o.font = `800 ${fs}px ${family}`;
      o.textAlign = "center";
      o.textBaseline = "alphabetic";
      o.fillStyle = "#000";
      const k = fs / 100;
      o.fillText(word, W / 2, H / 2 + ((asc - desc) * k) / 2);

      const data = o.getImageData(0, 0, off.width, off.height).data;
      const next = [];
      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) {
          let a = 0;
          let n = 0;
          for (let sy = -1; sy <= 1; sy++) {
            for (let sx = -1; sx <= 1; sx++) {
              const px = Math.round(x + (sx * step) / 3);
              const py = Math.round(y + (sy * step) / 3);
              if (px < 0 || py < 0 || px >= off.width || py >= off.height) continue;
              a += data[(py * off.width + px) * 4 + 3];
              n++;
            }
          }
          const cov = a / (n * 255);
          if (cov < 0.06) continue;
          next.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r: step * 0.46 * Math.sqrt(cov) });
        }
      }
      dots = next;

      if (!started && !reduce) {
        // Hold the dots scattered until the intro starts.
        for (const d of dots) {
          const ang = Math.random() * Math.PI * 2;
          const dist = (0.3 + Math.random() * 0.7) * Math.max(W, H) * 0.6;
          d.x = W / 2 + Math.cos(ang) * dist;
          d.y = H / 2 + Math.sin(ang) * dist * 0.5;
        }
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (!started && !reduce) return;
      const hot = [];
      ctx.beginPath();
      ctx.fillStyle = ink;
      const far = step * 1.6;
      for (const d of dots) {
        const disp = Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy);
        if (started && introT > 1 && disp > far) {
          hot.push(d);
          continue;
        }
        ctx.moveTo(d.x + d.r, d.y);
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      }
      ctx.fill();
      if (hot.length) {
        ctx.beginPath();
        ctx.fillStyle = accent;
        for (const d of hot) {
          ctx.moveTo(d.x + d.r, d.y);
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (destroyed) return;
      if (pointer.until && now > pointer.until) {
        pointer.active = false;
        pointer.until = 0;
      }
      introT = Math.min(introT + 1 / 70, 2);
      const kSpring = introT < 1 ? 0.012 + 0.05 * introT * introT : 0.07;
      const damp = 0.82;
      const R = Math.max(60, W * 0.075);
      let moving = false;

      for (const d of dots) {
        let ax = (d.hx - d.x) * kSpring;
        let ay = (d.hy - d.y) * kSpring;
        if (pointer.active && introT > 1) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < R) {
            const f = (1 - dist / R) ** 2;
            ax += (dx / dist) * f * 3.4 + (-dy / dist) * f * 1.8 + pointer.vx * f * 0.06;
            ay += (dy / dist) * f * 3.4 + (dx / dist) * f * 1.8 + pointer.vy * f * 0.06;
          }
        }
        d.vx = (d.vx + ax) * damp;
        d.vy = (d.vy + ay) * damp;
        d.x += d.vx;
        d.y += d.vy;
        if (!moving && (Math.abs(d.vx) + Math.abs(d.vy) > 0.03 || Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) > 0.2)) {
          moving = true;
        }
      }
      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
      draw();

      if ((moving || pointer.active || introT < 1) && visible) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (reduce || running || !started || !visible) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const toLocal = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e) => {
      const p = toLocal(e);
      if (pointer.active) {
        pointer.vx = p.x - pointer.x;
        pointer.vy = p.y - pointer.y;
      }
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = true;
      if (e.pointerType !== "mouse") pointer.until = performance.now() + 500;
      start();
    };
    const onLeave = (e) => {
      if (e.pointerType === "mouse") pointer.active = false;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);

    let resizeTimer;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        if (started) {
          introT = 2;
          for (const d of dots) {
            d.x = d.hx;
            d.y = d.hy;
          }
          draw();
        }
      }, 120);
    });
    ro.observe(wrap);

    apiRef.current = {
      assemble() {
        if (started) return;
        started = true;
        introT = reduce ? 2 : 0;
        draw();
        start();
      },
    };

    // Wait for the display font (max 3 s) so the dots trace the right letters.
    const fontReady = document.fonts
      ? Promise.race([
          document.fonts.load('800 100px "Bricolage Grotesque Variable"'),
          new Promise((r) => setTimeout(r, 3000)),
        ])
      : Promise.resolve();
    fontReady.then(() => {
      if (destroyed) return;
      build();
      if (ready) apiRef.current.assemble();
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word, ink, accent]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full touch-pan-y" />
    </div>
  );
};

export default DotWord;
