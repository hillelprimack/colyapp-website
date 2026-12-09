import React, { useEffect } from "react";
import { useRive, useStateMachineInput, Layout, Fit, Alignment, RuntimeLoader } from "@rive-app/react-canvas";

// Serve the Rive runtime from our own domain instead of a third-party CDN.
RuntimeLoader.setWasmUrl("/assets/rive.wasm");

/*
 * The real Coly from the app (public/assets/coly.riv, the same file the iOS and
 * Android apps use). Artboard "Coly", state machine "Coly", two number inputs:
 *   emotion  index into RIVE_MOODS
 *   color    index into RIVE_COLORS (recolours body, arms, feet, belly)
 * The canvas is bigger than the body box (hearts, confetti and "?" overflow),
 * laid out exactly like the app does it.
 */
export const RIVE_MOODS = [
  "idle", "wave", "happy", "laugh", "celebrate", "love", "wink", "thinking", "idea", "curious",
  "interested", "surprised", "sad", "worried", "angry", "confused", "sleepy", "talking",
  "tummyache", "proud", "shy",
];
export const RIVE_COLORS = [
  "sage", "sky", "rose", "lavender", "sunny", "peach", "mint", "coral", "ocean", "plum", "sand", "cocoa",
];

/* Site mood names (the "Mood" section chips etc.) -> Rive mood */
const SITE_TO_RIVE = {
  good: "happy",
  quiet: "idle",
  meh: "confused",
  tough: "sad",
  flare: "tummyache",
  streak: "celebrate",
  resting: "sleepy",
};
const toRive = (m) => (RIVE_MOODS.includes(m) ? m : SITE_TO_RIVE[m] || "idle");

const ColyRive = ({ size = 160, mood = "idle", color = "sage", className = "", style, testId = "coly-rive" }) => {
  const { rive, RiveComponent } = useRive({
    src: "/assets/coly.riv",
    artboard: "Coly",
    stateMachines: "Coly",
    autoplay: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
  });
  const emotion = useStateMachineInput(rive, "Coly", "emotion");
  const colorIn = useStateMachineInput(rive, "Coly", "color");

  useEffect(() => {
    if (emotion) emotion.value = Math.max(0, RIVE_MOODS.indexOf(toRive(mood)));
  }, [emotion, mood]);
  useEffect(() => {
    if (colorIn) colorIn.value = Math.max(0, RIVE_COLORS.indexOf(color));
  }, [colorIn, color]);

  const box = size * 1.36;
  return (
    <div
      data-testid={testId}
      role="img"
      aria-label="Coly, the Coly app mascot"
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      <div style={{ position: "absolute", width: box, height: box, left: -size * 0.18, top: -size * 0.289, pointerEvents: "none" }}>
        <RiveComponent style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};

export default ColyRive;
