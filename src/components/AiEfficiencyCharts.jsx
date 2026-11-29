import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Zap, Brain, ChevronRight, Info } from "lucide-react";

/* ============================================================================
   Coly AI Efficiency Charts — three interactive, brand-styled data-viz cards.
   ========================================================================= */

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const useCountUp = (target, duration = 1400, inView = true) => {
  const [value, setValue] = useState(0);
  const lastTarget = useRef(target);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const from = value;
    lastTarget.current = target;
    const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, inView]);
  return value;
};

/* ============================================================================
   Chart 1 — Draggable accuracy scrubber
   Users can drag a dot along the curve to see day-by-day accuracy.
   ========================================================================= */
const ACC_DATA = [42, 46, 52, 58, 63, 68, 72, 76, 80, 84, 87, 90, 92, 93, 94];
const AccuracyChart = ({ inView }) => {
  const svgRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(ACC_DATA.length - 1); // start at end
  const [dragging, setDragging] = useState(false);

  const width = 260;
  const height = 120;
  const padX = 10;
  const innerW = width - padX * 2;
  const step = innerW / (ACC_DATA.length - 1);

  const points = useMemo(
    () =>
      ACC_DATA.map((v, i) => ({
        x: padX + i * step,
        y: height - ((v - 30) / 65) * height,
        v,
      })),
    [step]
  );

  const pathD =
    "M" + points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L");
  const areaD = pathD + ` L${points[points.length - 1].x},${height} L${padX},${height} Z`;

  const setFromClientX = useCallback(
    (clientX) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const relX = ((clientX - rect.left) / rect.width) * width - padX;
      const idx = clamp(Math.round(relX / step), 0, ACC_DATA.length - 1);
      setActiveIdx(idx);
    },
    [step]
  );

  const onPointerDown = (e) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = (e) => {
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (_e) { /* noop */ }
  };

  const active = points[activeIdx];
  const activeXPct = (active.x / width) * 100;
  const activeYPct = (active.y / height) * 100;

  return (
    <div className="relative select-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className={`w-full h-[120px] touch-none block ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <defs>
          <linearGradient id="acc-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6FB089" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6FB089" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="acc-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3F7556" />
            <stop offset="100%" stopColor="#6FB089" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={padX}
            x2={width - padX}
            y1={height * f}
            y2={height * f}
            stroke="rgba(0,0,0,0.05)"
            strokeDasharray="3 4"
          />
        ))}

        <motion.path
          d={areaD}
          fill="url(#acc-fill)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        />
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#acc-stroke)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </svg>

      {/* Guide line — absolute positioned so it's not affected by SVG stretch */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 pointer-events-none"
        style={{
          left: `${activeXPct}%`,
          width: 0,
          borderLeft: "1.2px dashed rgba(63,117,86,0.5)",
        }}
      />

      {/* Active dot — HTML, so it stays perfectly round */}
      <div
        aria-hidden
        className="absolute pointer-events-none rounded-full bg-white border-[2.5px] border-coly-green-deep"
        style={{
          left: `${activeXPct}%`,
          top: `${activeYPct}%`,
          width: dragging ? 18 : 14,
          height: dragging ? 18 : 14,
          transform: "translate(-50%, -50%)",
          transition: "width 120ms ease, height 120ms ease",
          boxShadow: "0 4px 12px -3px rgba(63,117,86,0.4)",
        }}
      />

      {/* Value bubble */}
      <div
        className="absolute px-2.5 py-1 rounded-lg bg-coly-ink text-white text-[11px] font-black whitespace-nowrap pointer-events-none"
        style={{
          left: `${activeXPct}%`,
          top: `${activeYPct}%`,
          transform: "translate(-50%, calc(-100% - 14px))",
          boxShadow: "0 6px 16px -6px rgba(30,47,35,0.4)",
        }}
      >
        Day {activeIdx + 1} · {active.v}%
        <div className="absolute left-1/2 -bottom-1 w-2 h-2 bg-coly-ink rotate-45 -translate-x-1/2" />
      </div>
    </div>
  );
};

/* ============================================================================
   Chart 2 — Prediction gauge with a slider (drag days-of-data)
   ========================================================================= */
// Accuracy curve: at day D (7..90) → predicted %
const predictedAt = (day) => {
  const d = clamp(day, 7, 90);
  // logistic-ish smooth curve from 55 to 96
  const t = (d - 7) / (90 - 7);
  const eased = 1 - Math.pow(1 - t, 1.6);
  return Math.round(55 + eased * (96 - 55));
};

const RadialGauge = ({ inView }) => {
  const [days, setDays] = useState(30);
  const target = predictedAt(days);
  const value = useCountUp(target, 500, inView);

  const size = 150;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        <svg width={size} height={size} className="rotate-[-90deg]">
          <defs>
            <linearGradient id="gauge-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6FB089" />
              <stop offset="100%" stopColor="#3F7556" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="#F0EAD6"
            strokeWidth={stroke}
            fill="none"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="url(#gauge-g)"
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={inView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute flex flex-col items-center leading-none">
          <motion.span
            key={value}
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-[38px] font-black text-coly-ink tabular-nums"
          >
            {value}%
          </motion.span>
          <span className="text-[9px] font-extrabold tracking-[1.4px] uppercase text-coly-ink-soft mt-1">
            predicted
          </span>
        </div>
      </div>

      {/* Interactive slider */}
      <div className="w-full mt-4">
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-[10px] font-extrabold tracking-[1.3px] uppercase text-coly-ink-soft">
            Days using Coly
          </span>
          <span
            className="text-[13px] font-black tabular-nums text-coly-green-deep"
            data-testid="gauge-days"
          >
            {days}
          </span>
        </div>
        <input
          type="range"
          min={7}
          max={90}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="w-full accent-coly-green-deep coly-slider cursor-pointer"
          aria-label="Days using Coly"
        />
        <div className="mt-1 flex justify-between text-[9px] font-bold text-coly-ink-soft uppercase tracking-wider">
          <span>7d</span>
          <span>30d</span>
          <span>60d</span>
          <span>90d</span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Chart 3 — Clickable trigger rows with expand-to-detail
   ========================================================================= */
const TRIGGERS = [
  {
    name: "Dairy",
    pct: 87,
    tone: "warm",
    detail: "Symptoms rise 2.4× within 12h · 6 of your last 8 flares.",
  },
  {
    name: "Poor sleep",
    pct: 74,
    tone: "warm",
    detail: "Nights under 6h correlate with 38% higher next-day pain.",
  },
  {
    name: "Daily walks",
    pct: 68,
    tone: "cool",
    detail: "20-min walks ease evening pain by ~22% on average.",
  },
  {
    name: "Spicy meals",
    pct: 62,
    tone: "warm",
    detail: "Next-day discomfort spike in 5 of 7 tracked meals.",
  },
  {
    name: "Hydration ≥2L",
    pct: 55,
    tone: "cool",
    detail: "Smoother stools and fewer bloat episodes on well-hydrated days.",
  },
];

const TriggerBars = ({ inView }) => {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div className="flex flex-col gap-2">
      {TRIGGERS.map((t, i) => {
        const isOpen = openIdx === i;
        const isWarm = t.tone === "warm";
        return (
          <div key={t.name}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full text-left group rounded-xl px-1.5 py-1 -mx-1.5 hover:bg-coly-cream2/60 transition-colors"
              data-testid={`trigger-${t.name}`}
            >
              <div className="flex items-baseline justify-between mb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  {isWarm ? (
                    <TrendingUp className="w-3 h-3 text-coly-flare shrink-0" strokeWidth={3} style={{ color: "#B0554A" }} />
                  ) : (
                    <TrendingDown className="w-3 h-3 shrink-0" strokeWidth={3} style={{ color: "#3F7556" }} />
                  )}
                  <span className="text-[12.5px] font-extrabold text-coly-ink truncate">
                    {t.name}
                  </span>
                </div>
                <span
                  className="text-[11px] font-black tabular-nums"
                  style={{ color: isWarm ? "#B0554A" : "#3F7556" }}
                >
                  {t.pct}%
                </span>
              </div>
              <div className="h-[6px] rounded-full bg-coly-cream2/80 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: isWarm
                      ? "linear-gradient(90deg,#F4A28C,#E68069)"
                      : "linear-gradient(90deg,#6FB089,#3F7556)",
                  }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${t.pct}%` } : {}}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.9, ease: "easeOut" }}
                />
              </div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-1.5 mb-0.5 rounded-lg bg-coly-cream/80 border border-coly-ink/5 px-2.5 py-2 text-[11.5px] leading-snug text-coly-ink font-medium">
                    <Info className="w-3 h-3 inline-block mr-1 -mt-0.5 text-coly-ink-soft" strokeWidth={2.6} />
                    {t.detail}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

/* ============================================================================
   Container
   ========================================================================= */
const CardShell = ({ children, className = "", delay = 0, inView }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ delay, duration: 0.7, ease: "easeOut" }}
    whileHover={{ y: -4 }}
    className={`bg-white border border-coly-ink/5 rounded-3xl p-5 sm:p-6 ${className}`}
    style={{ boxShadow: "0 20px 40px -20px rgba(47,58,44,0.15)" }}
  >
    {children}
  </motion.div>
);

const CardHeader = ({ icon: Icon, tag, iconBg = "#EAF5EC", iconColor = "#3F7556" }) => (
  <div className="flex items-center gap-2 mb-3">
    <div
      className="w-7 h-7 rounded-lg flex items-center justify-center"
      style={{ background: iconBg }}
    >
      <Icon className="w-3.5 h-3.5" style={{ color: iconColor }} strokeWidth={2.6} />
    </div>
    <span
      className="text-[10px] font-extrabold tracking-[1.4px] uppercase"
      style={{ color: iconColor }}
    >
      {tag}
    </span>
  </div>
);

export const AiEfficiencyCharts = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4 w-full">
      {/* Card 1 — Draggable accuracy */}
      <CardShell delay={0.05} inView={inView}>
        <CardHeader icon={TrendingUp} tag="Accuracy" />
        <div className="text-[15px] font-extrabold text-coly-ink leading-tight mb-1">
          Sharpens with every log.
        </div>
        <div className="text-[11.5px] text-coly-ink-soft font-semibold leading-snug mb-4">
          Drag the dot to see accuracy on any day.
        </div>
        <AccuracyChart inView={inView} />
        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-[10px] font-bold text-coly-ink-soft uppercase tracking-wider">Day 1</span>
          <span className="text-[10px] font-bold text-coly-ink-soft uppercase tracking-wider">Day 15</span>
        </div>
        <div className="mt-3 inline-flex items-center gap-1 bg-coly-green/12 text-coly-green-deep rounded-full px-2.5 py-1 text-[11px] font-extrabold">
          <TrendingUp className="w-3 h-3" strokeWidth={3} />
          42% → 94%
        </div>
      </CardShell>

      {/* Card 2 — Gauge + slider */}
      <CardShell delay={0.18} inView={inView}>
        <CardHeader icon={Zap} tag="Flare prediction" iconBg="#FCEEDC" iconColor="#C49A2A" />
        <div className="text-[15px] font-extrabold text-coly-ink leading-tight mb-1">
          Spots flares before they hit.
        </div>
        <div className="text-[11.5px] text-coly-ink-soft font-semibold leading-snug mb-3">
          Slide to see how prediction grows with your data.
        </div>
        <RadialGauge inView={inView} />
      </CardShell>

      {/* Card 3 — Interactive triggers */}
      <CardShell delay={0.32} inView={inView}>
        <CardHeader icon={Brain} tag="Personal triggers" />
        <div className="text-[15px] font-extrabold text-coly-ink leading-tight mb-1">
          What&apos;s helping. What&apos;s hurting.
        </div>
        <div className="text-[11.5px] text-coly-ink-soft font-semibold leading-snug mb-3.5">
          Tap any trigger to see why.
        </div>
        <TriggerBars inView={inView} />
        <div className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-bold text-coly-ink-soft">
          <ChevronRight className="w-3 h-3" strokeWidth={3} />
          Updated live · from your data
        </div>
      </CardShell>
    </div>
  );
};

export default AiEfficiencyCharts;
