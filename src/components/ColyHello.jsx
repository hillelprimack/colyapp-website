import React, { useEffect, useRef, useState } from "react";
import ColyRive from "@/components/ColyRive";

const MESSAGE = "Hi, I'm Coly! How do you feel today? Let's log your gut feelings today.";
const TYPE_START = 0.85; // seconds after the wave begins
const CPS = 26; // characters per second
const WAVE_MS = 2600;

/**
 * The Rive Coly from the app saying hello, with a speech balloon that types out
 * his message. Starts when scrolled into view, pauses typing off screen, and shows
 * a calm Coly + the full message if the visitor prefers reduced motion.
 * Click or tap Coly to make him wave again.
 */
const ColyHello = ({ size = 150 }) => {
  const root = useRef(null);
  const [typed, setTyped] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [mood, setMood] = useState("idle");
  const waveTimer = useRef(0);

  const wave = () => {
    clearTimeout(waveTimer.current);
    setMood("wave");
    waveTimer.current = setTimeout(() => setMood("idle"), WAVE_MS);
  };

  useEffect(() => {
    const rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(rm);
    if (rm) { setTyped(MESSAGE.length); return undefined; }

    let started = false, visible = false, raf = 0, prev = 0, elapsed = 0, shown = 0, idleFor = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      elapsed += dt;
      if (elapsed > TYPE_START) {
        const n = Math.min(MESSAGE.length, Math.floor((elapsed - TYPE_START) * CPS));
        if (n !== shown) { shown = n; setTyped(n); }
      }
      idleFor += dt;
      if (idleFor > 11) { idleFor = 0; wave(); }
    };
    const start = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!started) { started = true; wave(); } start(); } else stop();
    }, { threshold: 0.35 });
    io.observe(root.current);
    return () => { io.disconnect(); stop(); clearTimeout(waveTimer.current); };
  }, []);

  const done = typed >= MESSAGE.length;
  const started = typed > 0;

  return (
    <div
      ref={root}
      className="flex items-center justify-center gap-1 sm:gap-3 mx-auto max-w-[620px]"
      data-testid="coly-hello"
    >
      <button
        type="button"
        onClick={wave}
        aria-label="Coly the mascot — click to say hi again"
        className="shrink-0 cursor-pointer bg-transparent border-0 p-0 outline-none focus-visible:ring-2 focus-visible:ring-coly-green rounded-full"
        style={{ width: "clamp(124px, 13vw, 168px)", height: "clamp(124px, 13vw, 168px)", marginLeft: "6%" }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <ColyRive size={size} mood={mood} />
        </div>
      </button>

      {/* speech balloon */}
      <div className="relative min-w-0 flex-1 max-w-[400px]" data-testid="coly-hello-bubble">
        <span
          aria-hidden="true"
          className="absolute -left-[7px] top-1/2 -translate-y-1/2 w-[15px] h-[15px] rotate-45 bg-white border-l border-b border-coly-ink/10"
          style={{ boxShadow: "-3px 3px 6px -4px rgba(31,42,55,0.12)" }}
        />
        <div
          className="relative bg-white border border-coly-ink/10 rounded-[22px] px-4 py-3 sm:px-5 sm:py-4 text-left"
          style={{ boxShadow: "0 14px 30px -18px rgba(31,42,55,0.35)" }}
        >
          <p className="sr-only">{MESSAGE}</p>
          {/* invisible full text reserves the height so the page never jumps */}
          <p aria-hidden="true" className="invisible m-0 text-[15px] sm:text-[18px] leading-snug font-bold">{MESSAGE}</p>
          <p aria-hidden="true" className="absolute inset-0 px-4 py-3 sm:px-5 sm:py-4 m-0 text-[15px] sm:text-[18px] leading-snug font-bold text-coly-ink">
            {started ? (
              <>
                {MESSAGE.slice(0, typed)}
                {!done && !reduced && <span className="inline-block w-[2px] h-[1em] -mb-[2px] ml-[1px] bg-coly-green-deep animate-pulse" />}
              </>
            ) : (
              <span className="inline-flex gap-1 items-center h-[1.2em]" data-testid="coly-typing">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-[7px] h-[7px] rounded-full bg-coly-ink/30 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ColyHello;
