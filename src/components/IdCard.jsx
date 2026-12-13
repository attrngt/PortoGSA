import { useEffect, useRef } from "react";

/*
  A lanyard ID card that hangs from the top edge of the About section.
  It behaves like a damped pendulum: drag it to swing it, let go and it settles.
  Hovering tilts it in 3D and moves the sleeve's reflection.
  The loop runs only while the card moves, and drops in once when first seen.
*/
const IdCard = ({ photo, strapLength = 150 }) => {
  const rootRef = useRef(null);
  const swingRef = useRef(null);
  const cardRef = useRef(null);
  const sheenRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const swing = swingRef.current;
    const card = cardRef.current;
    const sheen = sheenRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const s = {
      theta: 0, omega: 0, // swing angle (rad) and angular velocity (rad/frame)
      ry: 0, rx: 0, vry: 0, vrx: 0, // 3D tilt (deg)
      try_: 0, trx: 0,
      dragging: false, hovering: false,
      last: 0, raf: 0, running: false, dropped: false,
    };

    const OMEGA0_SQ = 0.0042; // natural frequency squared: about 1.6 s per swing
    const DAMP = 0.022;

    const render = () => {
      swing.style.transform = `rotate(${s.theta}rad)`;
      card.style.transform = `rotateY(${s.ry}deg) rotateX(${s.rx}deg)`;
      sheen.style.backgroundPosition = `${50 + s.ry * 3}% ${50 - s.rx * 3}%`;
    };

    const tick = (now) => {
      const dt = Math.min((now - (s.last || now)) / 16.67, 3) || 1;
      s.last = now;

      if (!s.dragging) {
        const alpha = -OMEGA0_SQ * Math.sin(s.theta) - DAMP * s.omega;
        s.omega += alpha * dt;
        s.theta += s.omega * dt;
      }

      // Tilt: follow the pointer on hover, otherwise lean with the swing.
      const targetY = s.hovering ? s.try_ : s.omega * -160;
      const targetX = s.hovering ? s.trx : 0;
      s.vry = (s.vry + (targetY - s.ry) * 0.12) * 0.72;
      s.vrx = (s.vrx + (targetX - s.rx) * 0.12) * 0.72;
      s.ry += s.vry * dt;
      s.rx += s.vrx * dt;
      render();

      const still =
        !s.dragging &&
        !s.hovering &&
        Math.abs(s.theta) < 0.0008 &&
        Math.abs(s.omega) < 0.0004 &&
        Math.abs(s.ry) < 0.05 &&
        Math.abs(s.rx) < 0.05;
      if (still) {
        s.running = false;
        s.last = 0;
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduce || s.running) return;
      s.running = true;
      s.raf = requestAnimationFrame(tick);
    };

    const pivot = () => {
      const r = root.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top };
    };

    let prevTheta = 0;
    const onDown = (e) => {
      if (reduce) return;
      s.dragging = true;
      card.setPointerCapture(e.pointerId);
      prevTheta = s.theta;
      start();
    };
    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      s.try_ = ((e.clientX - r.left) / r.width - 0.5) * 22;
      s.trx = -((e.clientY - r.top) / r.height - 0.5) * 16;
      if (s.dragging) {
        const p = pivot();
        const target = Math.max(-1.1, Math.min(1.1, Math.atan2(-(e.clientX - p.x), e.clientY - p.y)));
        s.theta += (target - s.theta) * 0.35;
        s.omega = s.theta - prevTheta;
        prevTheta = s.theta;
      }
      start();
    };
    const onUp = () => {
      s.dragging = false;
      start();
    };
    const onEnter = () => {
      s.hovering = true;
      start();
    };
    const onLeave = () => {
      s.hovering = false;
      start();
    };

    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);

    // Drop in with a swing the first time the card scrolls into view.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !s.dropped) {
          s.dropped = true;
          s.theta = 0.45;
          s.omega = 0;
          start();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(root);

    return () => {
      cancelAnimationFrame(s.raf);
      io.disconnect();
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto w-[15.5rem] md:w-[18rem]">
      <div ref={swingRef} className="origin-top will-change-transform" style={{ transformOrigin: "50% 0" }}>
        {/* Strap */}
        <div className="strap mx-auto w-7 rounded-b-sm" style={{ height: strapLength }} aria-hidden="true" />

        {/* Clip */}
        <svg className="relative z-10 mx-auto -mt-1 block" width="44" height="58" viewBox="0 0 44 58" aria-hidden="true">
          <defs>
            <linearGradient id="metal" x1="0" x2="1">
              <stop offset="0" stopColor="#8d9096" />
              <stop offset="0.45" stopColor="#e4e6ea" />
              <stop offset="1" stopColor="#7c8086" />
            </linearGradient>
          </defs>
          <rect x="9" y="0" width="26" height="10" rx="2" fill="url(#metal)" />
          <path d="M12 10 L22 34 L32 10" fill="none" stroke="url(#metal)" strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="22" cy="44" r="8.5" fill="none" stroke="url(#metal)" strokeWidth="3.5" />
          <rect x="20" y="32" width="4" height="6" rx="1" fill="url(#metal)" />
        </svg>

        {/* Card */}
        <div className="-mt-5" style={{ perspective: "900px" }}>
          <div
            ref={cardRef}
            role="img"
            aria-label="ID card: Attar Safaningrat, Junior Engineer at POLAR Lab UI. Drag to swing."
            className="relative aspect-[5/7] rounded-[1.4rem] overflow-hidden bg-ink shadow-[0_24px_50px_-18px_rgba(20,20,20,0.55)] cursor-grab active:cursor-grabbing touch-none select-none will-change-transform"
          >
            <img
              src={photo}
              alt=""
              draggable="false"
              className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/90" />

            {/* Punch hole for the clip */}
            <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-paper/90 ring-2 ring-white/40" />

            {/* Plastic sleeve edge */}
            <div className="absolute inset-2.5 rounded-[1.05rem] border border-white/25" />

            <div className="absolute inset-0 p-6 flex flex-col text-paper">
              <span className="font-display font-bold text-sm tracking-tight mt-6">AttarNgt</span>
              <span className="mt-auto font-display font-semibold text-[2.6rem] md:text-5xl leading-none tracking-tight -rotate-6 origin-left">
                Engineer
              </span>
              <div className="mt-6 flex items-end justify-between gap-3 text-[11px] leading-snug">
                <span className="font-semibold">
                  Attar
                  <br />
                  Safaningrat
                </span>
                <span className="text-right text-paper/85">
                  Junior Engineer
                  <br />
                  POLAR Lab UI
                </span>
              </div>
            </div>

            {/* Reflection on the sleeve, shifts with the tilt */}
            <div
              ref={sheenRef}
              className="absolute inset-0 pointer-events-none mix-blend-screen"
              style={{
                backgroundImage:
                  "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.22) 48%, transparent 60%)",
                backgroundSize: "250% 250%",
                backgroundPosition: "50% 50%",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdCard;
