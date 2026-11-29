import React from "react";
import { motion } from "framer-motion";
import AppBadges from "@/components/AppBadges";

/* Real screenshots from the current Coly app (demo account). */
const SHOTS = [
  { src: "/assets/app-diary.webp", title: "Your day at a glance", text: "One calm dial shows how today is going." },
  { src: "/assets/app-log.webp", title: "Log in seconds", text: "Mood, pain, bathroom, food — a few taps." },
  { src: "/assets/app-patterns.webp", title: "Patterns, not guesses", text: "Coly spots foods that tend to go with bad days." },
  { src: "/assets/app-chat.webp", title: "Just tell Coly", text: "Type it like a message. Coly logs it for you." },
  { src: "/assets/app-doctor.webp", title: "Ready for your doctor", text: "Appointments, reports and notes in one place." },
];

const Phone = ({ src, alt }) => (
  <div
    className="relative mx-auto w-[220px] sm:w-[240px] aspect-[648/1400] rounded-[34px] bg-coly-ink p-[7px]"
    style={{ boxShadow: "0 24px 50px -20px rgba(47,58,44,0.45)" }}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      className="w-full h-full object-cover rounded-[28px] select-none bg-coly-cream"
    />
  </div>
);

const AppShowcase = () => (
  <section className="py-14 sm:py-20" data-testid="app-showcase">
    <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
      <div className="text-center mb-10">
        <span className="inline-flex items-center bg-white border border-coly-ink/10 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-coly-green-deep">
          The real app
        </span>
        <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-black tracking-tight m-0 leading-[1.08]">
          See Coly in action.
        </h2>
      </div>

      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-5 px-5 lg:grid lg:grid-cols-5 lg:overflow-visible lg:mx-0 lg:px-0">
        {SHOTS.map((s, i) => (
          <motion.figure
            key={s.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="snap-center shrink-0 m-0 text-center"
          >
            <Phone src={s.src} alt={`Coly app: ${s.title}`} />
            <figcaption className="mt-4 max-w-[230px] mx-auto">
              <div className="font-black text-[17px] tracking-tight">{s.title}</div>
              <div className="text-[14px] text-coly-ink-soft font-medium mt-1 leading-snug">{s.text}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="text-[15px] font-extrabold text-coly-ink">Available on iPhone and Android</div>
        <AppBadges large />
      </div>
    </div>
  </section>
);

export default AppShowcase;
