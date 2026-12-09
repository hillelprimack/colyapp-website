import React from "react";
import ColyRive from "@/components/ColyRive";

/**
 * Coly mascot = the Rive Coly from the app (see ColyRive). Kept under the old
 * name so every page uses the same character as the app.
 * Very small sizes use the static app icon instead of spinning up a canvas.
 */
const colorFor = (bodyColor) => {
  if (!bodyColor) return "sage";
  const c = bodyColor.toLowerCase();
  if (c === "#fff" || c === "#ffffff") return "sage";
  if (c === "#f4a28c") return "coral";
  return "sage";
};

export const ColyMascot = ({ size = 200, mood = "good", bodyColor, className = "", testId = "coly-mascot" }) => {
  if (size < 56) {
    return (
      <img
        src="/apple-touch-icon.png"
        alt="Coly"
        width={size}
        height={size}
        data-testid={testId}
        className={`inline-block rounded-full ${className}`}
        style={{ width: size, height: size }}
        draggable={false}
      />
    );
  }
  return <ColyRive size={size} mood={mood} color={colorFor(bodyColor)} className={className} testId={testId} />;
};

/* Tiny avatar (nav etc): the app icon */
export const ColyAvatar = ({ size = 36, className = "" }) => (
  <img
    src="/apple-touch-icon.png"
    alt="Coly"
    width={size}
    height={size}
    className={`inline-block rounded-full ${className}`}
    style={{ width: size, height: size }}
    draggable={false}
  />
);

export default ColyMascot;
