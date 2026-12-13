import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/*
  Full-screen view of one certificate on a dark backdrop, with its details.
  Shows whatever the entry has: the picture when there is an `image`, a paper
  card with the details when there is none, and a link button when there is a
  `link`. Left/right arrows, swiping, or the buttons move through the folder;
  Escape, the close button or a click on the backdrop closes it.
*/
const SWIPE_PX = 50;

const Chevron = ({ dir }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CertificateLightbox = ({ items, index, label, onClose, onIndex }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const swipe = useRef(null);
  const c = items[index];
  const many = items.length > 1;
  const go = (d) => onIndex((index + d + items.length) % items.length);

  // Focus moves into the dialog and back to where it was on close; the page behind stops scrolling.
  useEffect(() => {
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (before instanceof HTMLElement) before.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowLeft" && many) go(-1);
      else if (e.key === "ArrowRight" && many) go(1);
      else if (e.key === "Tab") {
        // Keep Tab inside the dialog
        const f = dialogRef.current?.querySelectorAll("button, a[href]");
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  if (!c) return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      className="fixed inset-0 z-[100] bg-ink text-paper flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onPointerDown={(e) => {
        swipe.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const s = swipe.current;
        swipe.current = null;
        if (!s || !many) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 md:px-10 pt-5">
        <p className="text-sm text-mute-dark tabular-nums" aria-live="polite">
          {label}
          {many ? `, ${index + 1} of ${items.length}` : ""}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="h-11 px-4 rounded-full bg-paper/10 hover:bg-paper/20 active:bg-paper/25 text-sm font-semibold"
        >
          Close
        </button>
      </div>

      <div className="flex-1 min-h-0 flex items-center justify-center gap-3 px-3 md:px-6 py-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {many && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous certificate"
            className="hidden sm:grid place-items-center size-11 shrink-0 rounded-full bg-paper/10 hover:bg-paper/20 active:bg-paper/25"
          >
            <Chevron dir="left" />
          </button>
        )}

        {c.image ? (
          <img
            key={c.title}
            src={c.image}
            alt={`Certificate: ${c.title}, ${c.issuer}, ${c.date}`}
            width="1200"
            height="850"
            draggable={false}
            className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg bg-paper select-none"
          />
        ) : (
          <div key={c.title} className="w-full max-w-md aspect-[3/4] max-h-full rounded-2xl bg-paper text-ink p-8 flex flex-col">
            <p className="text-sm font-semibold text-mute">{c.issuer}</p>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight">{c.title}</p>
            <p className="mt-auto text-mute">{c.date}</p>
          </div>
        )}

        {many && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next certificate"
            className="hidden sm:grid place-items-center size-11 shrink-0 rounded-full bg-paper/10 hover:bg-paper/20 active:bg-paper/25"
          >
            <Chevron dir="right" />
          </button>
        )}
      </div>

      <div className="px-5 md:px-10 pb-6 md:pb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end max-w-5xl w-full mx-auto">
        <div>
          <h2 id="cert-lightbox-title" className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
            {c.title}
          </h2>
          <p className="text-mute-dark mt-1">
            {c.issuer}, {c.date}
          </p>
          {c.description && <p className="mt-2 max-w-2xl leading-relaxed">{c.description}</p>}
        </div>
        <div className="flex gap-2">
          {many && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous certificate" className="sm:hidden grid place-items-center size-11 rounded-full bg-paper/10 active:bg-paper/25">
                <Chevron dir="left" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next certificate" className="sm:hidden grid place-items-center size-11 rounded-full bg-paper/10 active:bg-paper/25">
                <Chevron dir="right" />
              </button>
            </>
          )}
          {c.link && (
            <a
              href={c.link}
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 inline-flex items-center rounded-full bg-paper text-ink font-semibold hover:bg-accent hover:text-ink active:opacity-90"
            >
              {c.linkLabel || "Verify"}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CertificateLightbox;
