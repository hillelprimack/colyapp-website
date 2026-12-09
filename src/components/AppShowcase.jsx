import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import AppBadges from "@/components/AppBadges";

/* Real screenshots from the current Coly app (demo account). */
const SHOTS = [
  { src: "/assets/app-diary.webp", title: "Your day at a glance", text: "One calm dial shows how today is going." },
  { src: "/assets/app-log.webp", title: "Log in seconds", text: "Mood, pain, bathroom, food — a few taps." },
  { src: "/assets/app-patterns.webp", title: "Patterns, not guesses", text: "Coly spots foods that tend to go with bad days." },
  { src: "/assets/app-chat.webp", title: "Just tell Coly", text: "Type it like a message. Coly logs it for you." },
  { src: "/assets/app-doctor.webp", title: "Ready for your doctor", text: "Appointments, reports and notes in one place." },
  { src: "/assets/app-achievements.webp", title: "Unlock badges as you go", text: "Streaks, levels and little wins for showing up." },
  { src: "/assets/app-community.webp", title: "Share your wins", text: "Cheer each other on in the Coly community." },
];
const LAST = SHOTS.length - 1;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* One phone in the 3D coverflow. `pos` is the (fractional) index in the centre. */
const PhoneItem = ({ i, pos, spacing, w, active, onPick }) => {
  const off = useTransform(pos, (p) => i - p);
  const x = useTransform(off, (o) => o * spacing);
  const scale = useTransform(off, (o) => 1 - Math.min(Math.abs(o), 2) * 0.13);
  const rotateY = useTransform(off, (o) => clamp(-o, -2, 2) * 20);
  const opacity = useTransform(off, (o) => Math.max(0, Math.min(1, 1 - (Math.abs(o) - 1.6) * 2.5)));
  const zIndex = useTransform(off, (o) => 20 - Math.round(Math.abs(o) * 4));
  const dim = useTransform(off, (o) => Math.min(Math.abs(o), 1) * 0.22);

  // pointer-follow tilt on the centred phone
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useSpring(my, { stiffness: 160, damping: 16 });
  const ty = useSpring(mx, { stiffness: 160, damping: 16 });
  const onMove = (e) => {
    if (!active || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    my.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      className="absolute top-1/2 left-1/2"
      style={{ x, scale, rotateY, opacity, zIndex, width: w, marginLeft: -w / 2, translateY: "-50%", transformPerspective: 1100 }}
      aria-hidden={!active}
    >
      <motion.button
        type="button"
        onClick={() => onPick(i)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        tabIndex={active ? -1 : 0}
        aria-label={`Show screen ${i + 1}: ${SHOTS[i].title}`}
        className="relative block w-full aspect-[648/1400] rounded-[34px] bg-coly-ink p-[7px] border-0 outline-none cursor-pointer"
        style={{
          rotateX: active ? tx : 0,
          rotateY: active ? ty : 0,
          transformPerspective: 900,
          boxShadow: "0 28px 55px -22px rgba(31,42,55,0.5)",
        }}
        whileTap={{ scale: 0.985 }}
      >
        <img
          src={SHOTS[i].src}
          alt={`Coly app: ${SHOTS[i].title}`}
          draggable={false}
          loading="eager"
          className="w-full h-full object-cover rounded-[28px] select-none bg-coly-cream pointer-events-none"
        />
        {/* soft dimming on the side phones, fades out as one slides to the centre */}
        <motion.div className="absolute inset-[7px] rounded-[28px] bg-coly-ink pointer-events-none" style={{ opacity: dim }} />
      </motion.button>
    </motion.div>
  );
};

const AppShowcase = () => {
  const stage = useRef(null);
  const pos = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(900);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const drag = useRef(null);

  // responsive sizing
  useEffect(() => {
    const el = stage.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const w = width < 480 ? 196 : width < 900 ? 220 : 240;
  const spacing = clamp(width * 0.3, 112, 250);
  const height = Math.round((w * 1400) / 648) + 36;

  const goTo = useCallback((n, userInitiated = false) => {
    const next = clamp(n, 0, LAST);
    setIndex(next);
    animate(pos, next, { type: "spring", stiffness: 190, damping: 24, mass: 0.9 });
    if (userInitiated) setAuto(false);
  }, [pos]);

  // gentle auto-advance until the visitor touches it
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!auto || !inView || reduce) return undefined;
    const id = setInterval(() => goTo(index >= LAST ? 0 : index + 1), 3800);
    return () => clearInterval(id);
  }, [auto, inView, index, goTo]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // drag / swipe: the phones follow the finger, then snap to the nearest screen
  const onDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, start: pos.get(), t: performance.now(), moved: false, locked: false };
    setAuto(false);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx) && e.pointerType === "touch") { drag.current = null; return; }
      d.locked = true; d.moved = true;
      try { stage.current.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    }
    let p = d.start - dx / spacing;
    if (p < 0) p *= 0.35; else if (p > LAST) p = LAST + (p - LAST) * 0.35; // rubber band at the ends
    pos.set(p);
  };
  const onUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    const dt = Math.max(1, performance.now() - d.t);
    const v = (-(e.clientX - d.x) / spacing) / (dt / 1000); // screens per second
    const target = Math.round(pos.get() + clamp(v * 0.18, -1.4, 1.4));
    goTo(target, true);
    // swallow the click that follows a drag so a swipe never opens a phone by accident
    const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    stage.current.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => stage.current && stage.current.removeEventListener("click", swallow, { capture: true }), 60);
  };
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1, true); }
  };

  const shot = SHOTS[index];

  return (
    <section className="py-14 sm:py-20 overflow-hidden" data-testid="app-showcase">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-flex items-center bg-white border border-coly-ink/10 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-coly-green-deep">
            The real app
          </span>
          <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-black tracking-tight m-0 leading-[1.08]">
            See Coly in action.
          </h2>
          <p className="mt-2 mb-0 text-[14px] text-coly-ink-soft font-semibold">Swipe, drag or tap a screen.</p>
        </div>

        <div className="relative">
          <div
            ref={stage}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Coly app screenshots"
            onKeyDown={onKey}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onMouseEnter={() => setAuto(false)}
            className="relative mx-auto w-full max-w-[1000px] outline-none select-none cursor-grab active:cursor-grabbing"
            style={{ height, touchAction: "pan-y", perspective: 1400 }}
            data-testid="showcase-stage"
          >
            {SHOTS.map((s, i) => (
              <PhoneItem key={s.src} i={i} pos={pos} spacing={spacing} w={w} active={i === index} onPick={(n) => goTo(n, true)} />
            ))}
          </div>

          {/* arrows (desktop) */}
          {[-1, 1].map((dir) => {
            const disabled = (dir < 0 && index === 0) || (dir > 0 && index === LAST);
            return (
              <button
                key={dir}
                type="button"
                disabled={disabled}
                onClick={() => goTo(index + dir, true)}
                aria-label={dir < 0 ? "Previous screen" : "Next screen"}
                data-testid={dir < 0 ? "showcase-prev" : "showcase-next"}
                className={`hidden md:flex absolute top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full bg-white border border-coly-ink/10 text-coly-ink shadow-md transition hover:scale-105 hover:border-coly-green disabled:opacity-30 disabled:hover:scale-100 ${dir < 0 ? "left-2 lg:left-10" : "right-2 lg:right-10"}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
                </svg>
              </button>
            );
          })}
        </div>

        {/* caption for the centred screen */}
        <div className="mt-2 text-center min-h-[84px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="font-black text-[19px] sm:text-[21px] tracking-tight">{shot.title}</div>
              <div className="text-[15px] text-coly-ink-soft font-medium mt-1 leading-snug max-w-[380px] mx-auto">{shot.text}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* dots */}
        <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label="Choose a screen">
          {SHOTS.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.title}
              onClick={() => goTo(i, true)}
              className="p-1.5 border-0 bg-transparent cursor-pointer"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-coly-green-deep" : "w-2 bg-coly-ink/20"}`} />
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="text-[15px] font-extrabold text-coly-ink">Available on iPhone and Android</div>
          <AppBadges large />
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
