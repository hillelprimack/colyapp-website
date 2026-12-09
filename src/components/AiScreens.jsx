import React from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, TrendingDown, Brain, Zap, Circle, ChevronRight } from "lucide-react";

/* ============================================================================
   In-frame Coly app screens — designed to sit inside PhoneFrame.
   Two variants:
    - <AiInsightsScreen /> — hero AI-detected pattern + micro trend
    - <AiTriggersScreen /> — ranked list of AI-surfaced potential triggers
   Both are pure React (no images), scale with the phone frame.
   ============================================================================ */

const ScreenWrap = ({ children }) => (
  <div className="absolute inset-0 bg-[#F3FAF6] overflow-hidden select-none pointer-events-none">
    {children}
  </div>
);

/* ---------------------- AI INSIGHTS SCREEN ---------------------- */
export const AiInsightsScreen = () => (
  <ScreenWrap>
    <div className="pt-[70px] px-5 pb-6 h-full flex flex-col gap-4">
      {/* App header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold tracking-[1.2px] uppercase text-[#6B7A74]">
            Good evening
          </div>
          <div className="text-[26px] font-black tracking-tight text-[#14201A] leading-tight">
            Sam
          </div>
        </div>
        <div className="w-11 h-11 rounded-full bg-white border border-black/5 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-[#C49A2A]" strokeWidth={2.4} />
        </div>
      </div>

      {/* AI hero card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="rounded-3xl p-5 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#3C9A6B 0%,#74D3A0 55%,#74D3A0 100%)",
          boxShadow: "0 20px 40px -20px rgba(63,117,86,0.6)",
        }}
      >
        {/* decorative blob */}
        <div
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none"
          style={{ background: "rgba(255,255,255,0.15)" }}
        />
        <div
          className="absolute -bottom-10 -left-4 w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        <div className="relative flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
            <Brain className="w-3.5 h-3.5" strokeWidth={2.6} />
          </div>
          <span className="text-[10px] font-extrabold tracking-[1.4px] uppercase text-white/90">
            AI Insight · 87% match
          </span>
        </div>
        <div className="text-[19px] font-extrabold leading-[1.2] mb-2 relative">
          Dairy looks like a trigger for your flares.
        </div>
        <div className="text-[12.5px] font-medium leading-[1.5] text-white/85 relative">
          Symptoms rise <span className="font-extrabold text-white">2.4×</span> within
          12h of dairy on 6 of your last 8 flares.
        </div>

        <div className="mt-4 flex items-center gap-2 relative">
          <button
            type="button"
            className="bg-white text-[#3C9A6B] rounded-full px-3.5 py-1.5 text-[11px] font-extrabold shadow-sm"
          >
            Track dairy
          </button>
          <button
            type="button"
            className="bg-white/15 text-white rounded-full px-3.5 py-1.5 text-[11px] font-extrabold"
          >
            Not for me
          </button>
        </div>
      </motion.div>

      {/* Trend card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="rounded-3xl bg-white border border-black/5 p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[10px] font-extrabold tracking-[1.3px] uppercase text-[#6B7A74]">
              14-day pain trend
            </div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-[24px] font-black text-[#14201A] leading-none">
                3.2
              </span>
              <span className="text-[11px] font-bold text-[#6B7A74]">/10</span>
              <span className="ml-2 inline-flex items-center gap-0.5 bg-[#E6F5EC] text-[#3C9A6B] rounded-full px-2 py-0.5 text-[10px] font-extrabold">
                <TrendingDown className="w-3 h-3" strokeWidth={3} />
                -34%
              </span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#E6F5EC] flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-[#3C9A6B]" strokeWidth={2.6} />
          </div>
        </div>

        {/* Mini bar chart */}
        <MiniTrend />
      </motion.div>

      {/* Suggested action */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="rounded-2xl bg-[#E6F5EC] border border-[#F4C95D]/40 p-3.5 flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-full bg-[#F4C95D] flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-[#14201A]" fill="currentColor" strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[12.5px] font-extrabold text-[#14201A] leading-tight">
            Log tonight&apos;s dinner
          </div>
          <div className="text-[11px] text-[#6B7A74] font-semibold mt-0.5">
            Helps Coly refine your triggers.
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#6B7A74] shrink-0" strokeWidth={2.4} />
      </motion.div>
    </div>
  </ScreenWrap>
);

/* Simple animated bar chart — 14 bars, height varies to feel real */
const MiniTrend = () => {
  const values = [6, 5, 7, 6, 5, 4, 5, 4, 4, 3, 3, 4, 3, 2];
  const max = 10;
  return (
    <div className="flex items-end gap-[3px] h-16">
      {values.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${(v / max) * 100}%` }}
          transition={{ delay: 0.5 + i * 0.03, duration: 0.5, ease: "easeOut" }}
          className="flex-1 rounded-t-md"
          style={{
            background:
              v > 5
                ? "linear-gradient(180deg,#F4A28C,#E68069)"
                : "linear-gradient(180deg,#74D3A0,#3C9A6B)",
          }}
        />
      ))}
    </div>
  );
};

/* ---------------------- AI TRIGGERS SCREEN ---------------------- */
const TRIGGERS = [
  { name: "Dairy", pct: 87, direction: "worse", color: "#F4A28C", note: "6 of 8 flares" },
  { name: "Poor sleep (<6h)", pct: 74, direction: "worse", color: "#F4A28C", note: "correlated w/ pain" },
  { name: "Spicy meals", pct: 62, direction: "worse", color: "#F4C95D", note: "next-day discomfort" },
  { name: "Daily walks", pct: 68, direction: "better", color: "#74D3A0", note: "eases pain 22%" },
  { name: "Hydration ≥ 2L", pct: 55, direction: "better", color: "#74D3A0", note: "smoother stools" },
];

export const AiTriggersScreen = () => (
  <ScreenWrap>
    <div className="pt-[70px] px-5 pb-6 h-full flex flex-col gap-4">
      {/* header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 rounded-lg bg-[#3C9A6B] flex items-center justify-center">
            <Brain className="w-3.5 h-3.5 text-white" strokeWidth={2.6} />
          </div>
          <span className="text-[10px] font-extrabold tracking-[1.4px] uppercase text-[#3C9A6B]">
            AI-detected triggers
          </span>
        </div>
        <div className="text-[22px] font-black text-[#14201A] leading-[1.15] tracking-tight">
          What&apos;s helping.<br />What&apos;s hurting.
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-2.5">
        <StatCard label="Better" value="2" color="#3C9A6B" bg="#E6F5EC" />
        <StatCard label="Worse" value="3" color="#B0554A" bg="#FCE7DE" />
      </div>

      {/* Trigger list */}
      <div className="flex flex-col gap-2 flex-1 overflow-hidden">
        {TRIGGERS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
            className="rounded-2xl bg-white border border-black/5 p-3 flex items-center gap-3"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ background: `${t.color}30` }}
            >
              {t.direction === "better" ? (
                <TrendingDown className="w-4 h-4" style={{ color: t.color }} strokeWidth={2.8} />
              ) : (
                <TrendingUp className="w-4 h-4" style={{ color: t.color }} strokeWidth={2.8} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-extrabold text-[#14201A] truncate">
                {t.name}
              </div>
              <div className="text-[10.5px] text-[#6B7A74] font-semibold mt-0.5 truncate">
                {t.note}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div
                className="text-[14px] font-black leading-none"
                style={{ color: t.color }}
              >
                {t.pct}%
              </div>
              <div className="text-[9px] text-[#6B7A74] font-bold uppercase tracking-wider mt-0.5">
                match
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* footer */}
      <div className="flex items-center gap-1.5 justify-center text-[10px] font-bold text-[#6B7A74]">
        <Circle className="w-1.5 h-1.5" fill="#74D3A0" strokeWidth={0} />
        Updated 2 min ago · from 42 days of your data
      </div>
    </div>
  </ScreenWrap>
);

const StatCard = ({ label, value, color, bg }) => (
  <div
    className="rounded-2xl p-3 flex items-center gap-3"
    style={{ background: bg }}
  >
    <div
      className="text-[28px] font-black leading-none"
      style={{ color }}
    >
      {value}
    </div>
    <div>
      <div
        className="text-[9px] font-extrabold tracking-[1.3px] uppercase"
        style={{ color }}
      >
        Triggers
      </div>
      <div
        className="text-[13px] font-extrabold"
        style={{ color }}
      >
        {label}
      </div>
    </div>
  </div>
);

export default AiInsightsScreen;
