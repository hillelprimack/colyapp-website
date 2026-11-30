/* eslint-disable */
// Generated from the app's lib/colyRig.ts — same keyframes as the in-app Coly.
/**
 * Coly rig — keyframe timelines for the mascot, shared by every renderer.
 *
 * Both the in-app component (ColyRig.tsx, Reanimated + react-native-svg) and the
 * web preview call `samplePose(anim, t)` and draw the returned numbers, so an
 * animation looks identical everywhere. Plain functions only (no imports) so
 * they can run as Reanimated worklets and in a browser.
 *
 * Units: the mascot is drawn on a 100×100 canvas. Angles are degrees, clockwise.
 * Time is in seconds. Each keyframe is [time, value, easing?]; the easing is how
 * the value ARRIVES at that keyframe: 'l' linear, 'io' ease-in-out (default),
 * 'o' ease-out, 'i' ease-in, 'b' ease-out with a small overshoot.
 */
/** The mascot standing still with a soft smile and round eyes. */
export const REST = {
    y: 0, sx: 1, sy: 1, rot: 0,
    armR: 22, armL: -22,
    eyeRound: 1, eyeOpen: 1, lookX: 0, lookY: 0,
    browR: 0, browRy: 0, browRrot: 0, browL: 0, browLy: 0, browLrot: 0,
    mw: 7, my: 60, mcy: 68, mfill: 0, mO: 0,
    cheek: 0.7,
    sp1: 0, sp2: 0, sp3: 0,
    qm: 0, qmY: 0, qmRot: 0,
    thumb: 0, tear: 0, conf: 0, trophy: 0, bub: 0, dots: 0, dotsRot: 0,
};
// ───────────────────────── easing ─────────────────────────
export function ease(name, x) {
    if (x <= 0)
        return 0;
    if (x >= 1)
        return 1;
    switch (name) {
        case 'l': return x;
        case 'o': {
            const k = 1 - x;
            return 1 - k * k * k;
        }
        case 'i': return x * x * x;
        case 'b': {
            const c1 = 1.70158, c3 = c1 + 1, k = x - 1;
            return 1 + c3 * k * k * k + c1 * k * k;
        }
        default: return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; // 'io'
    }
}
function sampleTrack(keys, t) {
    const n = keys.length;
    if (t <= keys[0][0])
        return keys[0][1];
    if (t >= keys[n - 1][0])
        return keys[n - 1][1];
    for (let i = 1; i < n; i++) {
        const b = keys[i];
        if (t <= b[0]) {
            const a = keys[i - 1];
            const span = b[0] - a[0];
            const p = span > 0 ? (t - a[0]) / span : 1;
            return a[1] + (b[1] - a[1]) * ease(b[2], p);
        }
    }
    return keys[n - 1][1];
}
/** Pose of the mascot at time `t` (seconds) of animation `anim`. */
export function samplePose(anim, t) {
    const d = anim.duration;
    const tt = anim.loop ? ((t % d) + d) % d : Math.min(Math.max(t, 0), d);
    const pose = {};
    for (const k in REST)
        pose[k] = REST[k];
    for (const k in anim.tracks)
        pose[k] = sampleTrack(anim.tracks[k], tt);
    return pose;
}
/** Linear blend of two poses (k=0 → a, k=1 → b). Used to glide between animations. */
export function mixPose(a, b, k) {
    const out = {};
    for (const key in b)
        out[key] = a[key] + (b[key] - a[key]) * k;
    return out;
}
// ───────────────────────── timeline helpers (run once at load) ─────────────────────────
/** Swing between base+amp and base-amp, `cycles` times, from t0 to t1. */
function swing(t0, t1, cycles, base, amp) {
    const out = [[t0, base]];
    const steps = cycles * 2;
    for (let i = 1; i <= steps; i++) {
        const t = t0 + ((t1 - t0) * i) / steps;
        out.push([t, i === steps ? base : base + (i % 2 ? -amp : amp)]);
    }
    return out;
}
const cat = (...parts) => [].concat(...parts);
function blink(t, to = 0.06) {
    return [[t, 1], [t + 0.07, to], [t + 0.17, 1]];
}
// ───────────────────────── the four animations ─────────────────────────
/** Always there: breathing, a slow sway, blinks and a curious glance around. */
const idle = {
    duration: 5,
    loop: true,
    tracks: {
        sy: [[0, 1], [1.25, 1.024], [2.5, 1], [3.75, 1.024], [5, 1]],
        sx: [[0, 1], [1.25, 0.988], [2.5, 1], [3.75, 0.988], [5, 1]],
        rot: [[0, 0], [1.6, 1.3], [3.4, -1.1], [5, 0]],
        armR: [[0, 22], [1.25, 25], [2.5, 22], [3.75, 25], [5, 22]],
        armL: [[0, -22], [1.25, -25], [2.5, -22], [3.75, -25], [5, -22]],
        eyeOpen: cat(blink(1.7), blink(3.9), [[4.12, 1]], blink(4.2).slice(1), [[5, 1]]),
        lookX: [[0, 0], [2.2, 0], [2.7, 0.9], [3.3, 0.9], [3.8, -0.7], [4.4, -0.7], [4.9, 0], [5, 0]],
        lookY: [[0, 0], [2.2, 0], [2.7, -0.25], [3.3, -0.25], [3.8, 0.15], [4.4, 0.15], [4.9, 0], [5, 0]],
    },
};
/** Hello: little crouch, hop, arm up, four waves, sparkles, settle. */
const wave = {
    duration: 3,
    loop: false,
    tracks: {
        y: [[0, 0], [0.16, 1.6], [0.42, -8, 'o'], [0.7, 0, 'i'], [0.9, 0.4], [1.02, 0], [1.7, 0], [1.88, -3, 'o'], [2.1, 0, 'i'], [3, 0]],
        sy: [[0, 1], [0.16, 0.93], [0.42, 1.07, 'o'], [0.7, 1, 'i'], [0.76, 0.9, 'o'], [0.95, 1, 'io'], [1.7, 1], [1.88, 1.03], [2.1, 0.97], [2.3, 1], [3, 1]],
        sx: [[0, 1], [0.16, 1.05], [0.42, 0.96, 'o'], [0.7, 1, 'i'], [0.76, 1.07, 'o'], [0.95, 1, 'io'], [3, 1]],
        rot: [[0, 0], [0.2, 1.5], [0.6, -4], [1.2, -3], [2.2, -2], [2.9, 0]],
        armR: cat([[0, 22], [0.22, 22]], [[0.55, -46, 'b']], swing(0.55, 2.25, 4, -46, 20).slice(1), [[2.75, 22]]),
        armL: [[0, -22], [0.45, -32], [0.75, -12], [1.25, -26], [1.9, -16], [2.5, -22], [3, -22]],
        eyeRound: [[0, 1], [0.14, 0], [2.45, 0], [2.75, 1]],
        mw: [[0, 7], [0.14, 8.5], [2.5, 8.5], [2.8, 7]],
        my: [[0, 60], [0.14, 58], [2.5, 58], [2.8, 60]],
        mcy: [[0, 68], [0.14, 71], [2.5, 71], [2.8, 68]],
        mfill: [[0, 0], [0.14, 1], [2.5, 1], [2.8, 0]],
        cheek: [[0, 0.7], [0.3, 1], [2.5, 1], [3, 0.7]],
        sp1: [[0.45, 0], [0.8, 1, 'b'], [1.5, 1], [1.95, 0]],
        sp2: [[0.7, 0], [1.05, 1, 'b'], [1.75, 1], [2.15, 0]],
        sp3: [[0.95, 0], [1.3, 1, 'b'], [2.0, 1], [2.4, 0]],
    },
};
/** Celebration: two big hops, both arms up cheering, confetti bursts. */
const celebration = {
    duration: 3.6,
    loop: false,
    tracks: {
        y: [[0, 0], [0.14, 2.4], [0.4, -11, 'o'], [0.72, 0, 'i'], [0.78, 1.4], [0.95, 0], [1.35, 0], [1.5, 2.2], [1.72, -12, 'o'], [2.05, 0, 'i'], [2.12, 1.4], [2.3, 0], [3.6, 0]],
        sy: [[0, 1], [0.14, 0.92], [0.4, 1.08, 'o'], [0.72, 1, 'i'], [0.78, 0.92], [0.95, 1], [1.35, 1], [1.5, 0.92], [1.72, 1.08, 'o'], [2.05, 1, 'i'], [2.12, 0.92], [2.3, 1], [3.6, 1]],
        sx: [[0, 1], [0.14, 1.06], [0.4, 0.95, 'o'], [0.72, 1, 'i'], [0.78, 1.07], [0.95, 1], [1.35, 1], [1.5, 1.06], [1.72, 0.95, 'o'], [2.05, 1, 'i'], [2.12, 1.07], [2.3, 1], [3.6, 1]],
        rot: [[0, 0], [0.4, -3], [0.72, 0], [1.72, 3], [2.05, 0], [3.6, 0]],
        armR: cat([[0, 22], [0.12, 22], [0.4, -52, 'b']], swing(0.55, 2.9, 5, -52, 12).slice(1), [[3.4, 22]]),
        armL: cat([[0, -22], [0.12, -22], [0.4, 52, 'b']], swing(0.55, 2.9, 5, 52, -12).slice(1), [[3.4, -22]]),
        eyeRound: [[0, 1], [0.12, 0], [3.0, 0], [3.3, 1]],
        mw: [[0, 7], [0.12, 9], [3.0, 9], [3.4, 7]],
        my: [[0, 60], [0.12, 57], [3.0, 57], [3.4, 60]],
        mcy: [[0, 68], [0.12, 74], [3.0, 74], [3.4, 68]],
        mfill: [[0, 0], [0.12, 1], [3.0, 1], [3.4, 0]],
        cheek: [[0, 0.7], [0.3, 1], [3.0, 1], [3.6, 0.7]],
        conf: [[0.3, 0], [1.7, 1, 'l'], [1.71, 0], [1.9, 0], [3.2, 1, 'l'], [3.21, 0]],
        sp1: [[0.4, 0], [0.75, 1, 'b'], [1.5, 1], [1.9, 0], [2.0, 0], [2.3, 1, 'b'], [2.9, 1], [3.3, 0]],
        sp2: [[0.6, 0], [0.95, 1, 'b'], [1.7, 1], [2.1, 0], [2.2, 0], [2.5, 1, 'b'], [3.1, 1], [3.4, 0]],
        sp3: [[0.8, 0], [1.15, 1, 'b'], [1.9, 1], [2.3, 0]],
    },
};
/** Thinking: head cocked, one brow up, hand tapping the cheek, loading dots spin. */
const thinking = {
    duration: 4.2,
    loop: false,
    tracks: {
        rot: [[0, 0], [0.55, -7, 'o'], [3.4, -7], [4.0, 0]],
        y: [[0, 0], [0.25, 0.8], [0.45, -1.5, 'o'], [0.65, 0], [4.2, 0]],
        eyeOpen: cat([[0, 1], [0.3, 1.1]], blink(1.5, 0.06).map((k) => [k[0], k[1] === 1 ? 1.1 : 0.06]), [[3.4, 1.1], [3.8, 1]]),
        lookX: [[0.25, 0], [0.7, 0.9, 'o'], [2.9, 0.9], [3.3, 0.2], [4.0, 0]],
        lookY: [[0.25, 0], [0.7, -0.8, 'o'], [2.9, -0.8], [3.3, -0.1], [4.0, 0]],
        browR: [[0.3, 0], [0.6, 1], [3.4, 1], [3.8, 0]],
        browRy: [[0.3, 0], [0.6, -4], [3.4, -4], [3.8, 0]],
        browRrot: [[0.3, 0], [0.6, -14], [3.4, -14], [3.8, 0]],
        browL: [[0.3, 0], [0.6, 1], [3.4, 1], [3.8, 0]],
        browLy: [[0.3, 0], [0.6, 1.2], [3.4, 1.2], [3.8, 0]],
        browLrot: [[0.3, 0], [0.6, 9], [3.4, 9], [3.8, 0]],
        mw: [[0.3, 7], [0.7, 5], [3.4, 5], [3.9, 7]],
        my: [[0.3, 60], [0.7, 63], [3.4, 63], [3.9, 60]],
        mcy: [[0.3, 68], [0.7, 60.5], [3.4, 60.5], [3.9, 68]],
        armR: cat([[0, 22], [0.4, 22], [1.05, 150, 'b']], swing(1.4, 2.8, 3, 150, 5), [[3.6, 22]]),
        dots: [[0.4, 0], [0.8, 1], [3.4, 1], [3.9, 0]],
        dotsRot: [[0, 0], [4.2, 540, 'l']],
    },
};
/** Sad: sags, eyes down, slanted brows, a frown, arms hang, a tear rolls down. */
const sad = {
    duration: 4.4,
    loop: false,
    tracks: {
        y: [[0, 0], [0.6, 2.4, 'o'], [4.0, 2.4], [4.4, 0]],
        sy: [[0, 1], [0.6, 0.95, 'o'], [1.8, 0.935], [2.6, 0.95], [4.0, 0.95], [4.4, 1]],
        sx: [[0, 1], [0.6, 1.03, 'o'], [1.8, 1.04], [2.6, 1.03], [4.0, 1.03], [4.4, 1]],
        rot: [[0, 0], [0.6, -2], [4.0, -2], [4.4, 0]],
        eyeOpen: cat([[0, 1], [0.5, 0.92]], blink(2.9, 0.06).map((k) => [k[0], k[1] === 1 ? 0.92 : 0.06]), [[4.0, 0.92], [4.4, 1]]),
        lookY: [[0, 0], [0.6, 0.75, 'o'], [4.0, 0.75], [4.4, 0]],
        lookX: [[0, 0], [1.4, 0.3], [2.6, -0.3], [3.6, 0], [4.4, 0]],
        browL: [[0.3, 0], [0.7, 1], [4.0, 1], [4.4, 0]],
        browR: [[0.3, 0], [0.7, 1], [4.0, 1], [4.4, 0]],
        browLrot: [[0.3, 0], [0.7, -18], [4.0, -18], [4.4, 0]],
        browRrot: [[0.3, 0], [0.7, 18], [4.0, 18], [4.4, 0]],
        browLy: [[0.3, 0], [0.7, 2], [4.0, 2], [4.4, 0]],
        browRy: [[0.3, 0], [0.7, 2], [4.0, 2], [4.4, 0]],
        mw: [[0.4, 7], [0.8, 5.5], [4.0, 5.5], [4.4, 7]],
        my: [[0.4, 60], [0.8, 66], [4.0, 66], [4.4, 60]],
        mcy: [[0.4, 68], [0.8, 59.5], [4.0, 59.5], [4.4, 68]],
        cheek: [[0, 0.7], [0.7, 0.35], [4.0, 0.35], [4.4, 0.7]],
        armR: cat([[0, 22], [0.7, 80, 'o']], swing(1.0, 3.8, 2, 80, 3), [[4.4, 22]]),
        armL: cat([[0, -22], [0.7, -80, 'o']], swing(1.0, 3.8, 2, -80, -3), [[4.4, -22]]),
        tear: [[0.9, 0], [2.3, 1, 'i'], [2.31, 0], [2.9, 0], [4.2, 1, 'i'], [4.21, 0], [4.4, 0]],
    },
};
/** Reward: trophy pops in, thumbs up, proud smile. */
const reward = {
    duration: 4,
    loop: false,
    tracks: {
        y: [[0, 0], [0.2, 1.4], [0.45, -6, 'o'], [0.75, 0, 'i'], [0.82, 0.8], [1.0, 0], [4, 0]],
        sy: [[0, 1], [0.2, 0.95], [0.45, 1.05, 'o'], [0.75, 1, 'i'], [0.82, 0.96], [1.0, 1], [1.7, 1], [1.9, 0.97], [2.1, 1], [2.7, 1], [2.9, 0.97], [3.1, 1], [4, 1]],
        sx: [[0, 1], [0.2, 1.04], [0.45, 0.97, 'o'], [0.75, 1, 'i'], [1.0, 1], [4, 1]],
        rot: [[0, 0], [0.5, 2], [2.0, -1.5], [3.4, 1], [4, 0]],
        armL: [[0, -22], [0.3, -22], [0.7, -42, 'b'], [3.4, -42], [3.8, -22]],
        armR: cat([[0, 22], [0.3, 22], [0.75, -44, 'b']], swing(1.3, 2.9, 2, -44, 6), [[3.5, -44], [3.9, 22]]),
        thumb: [[0.6, 0], [0.85, 1, 'b'], [3.5, 1], [3.8, 0]],
        trophy: [[0.25, 0], [0.75, 1, 'b'], [3.4, 1], [3.85, 0, 'i']],
        eyeRound: [[0, 1], [0.2, 0], [3.5, 0], [3.8, 1]],
        mw: [[0, 7], [0.2, 8.5], [3.5, 8.5], [3.9, 7]],
        my: [[0, 60], [0.2, 58], [3.5, 58], [3.9, 60]],
        mcy: [[0, 68], [0.2, 71], [3.5, 71], [3.9, 68]],
        mfill: [[0, 0], [0.2, 1], [3.5, 1], [3.9, 0]],
        cheek: [[0, 0.7], [0.4, 1], [3.5, 1], [4, 0.7]],
        sp1: [[0.7, 0], [1.05, 1, 'b'], [1.8, 1], [2.2, 0], [2.6, 0], [2.9, 1, 'b'], [3.4, 1], [3.7, 0]],
        sp2: [[0.95, 0], [1.3, 1, 'b'], [2.1, 1], [2.5, 0]],
        sp3: [[1.4, 0], [1.75, 1, 'b'], [2.6, 1], [3.0, 0]],
    },
};
/** Empty state: holds up a "?" bubble, shrugs, looks side to side. */
const empty = {
    duration: 4.4,
    loop: false,
    tracks: {
        rot: [[0, 0], [0.8, 2], [1.6, -3], [2.4, 2], [3.2, -2], [4.0, 0]],
        y: [[0, 0], [1.2, 0], [1.45, -1.6, 'o'], [1.8, 0, 'i'], [4.4, 0]],
        armL: [[0, -22], [0.3, -22], [0.8, -42, 'b'], [3.9, -42], [4.3, -22]],
        armR: cat([[0, 22], [0.9, 22], [1.3, -26, 'b']], swing(1.5, 2.9, 2, -26, 8), [[3.6, 22]]),
        bub: [[0.3, 0], [0.8, 1, 'b'], [3.9, 1], [4.3, 0, 'i']],
        eyeOpen: cat([[0, 1]], blink(2.0, 0.06), [[4.4, 1]]),
        lookX: [[0.3, 0], [0.8, -0.9], [1.6, 0.9], [2.4, -0.8], [3.2, 0.8], [3.8, 0], [4.4, 0]],
        browR: [[0.5, 0], [0.9, 1], [3.6, 1], [4.0, 0]],
        browRy: [[0.5, 0], [0.9, -3.5], [3.6, -3.5], [4.0, 0]],
        browRrot: [[0.5, 0], [0.9, -10], [3.6, -10], [4.0, 0]],
        mw: [[0.4, 7], [0.9, 4.5], [3.6, 4.5], [4.1, 7]],
        my: [[0.4, 60], [0.9, 63], [3.6, 63], [4.1, 60]],
        mcy: [[0.4, 68], [0.9, 63], [3.6, 63], [4.1, 68]],
        cheek: [[0, 0.7], [0.8, 0.5], [3.6, 0.5], [4.2, 0.7]],
    },
};
/** Ooh!: leans in, eyes widen, little hop, small "o" then a big smile, sparkles. */
const interest = {
    duration: 3.4,
    loop: false,
    tracks: {
        sx: [[0, 1], [0.35, 1.05, 'o'], [3.0, 1.05], [3.4, 1]],
        sy: [[0, 1], [0.35, 1.05, 'o'], [1.95, 1.05], [2.1, 1.0], [2.25, 1.05], [3.0, 1.05], [3.4, 1]],
        y: [[0, 0], [0.18, 1.2], [0.4, -4.5, 'o'], [0.62, 0, 'i'], [3.4, 0]],
        rot: [[0, 0], [0.5, 2, 'o'], [1.4, -1.5], [2.3, 2], [3.4, 0]],
        eyeOpen: cat([[0, 1], [0.3, 1.2, 'o'], [3.0, 1.2], [3.4, 1]], []),
        lookX: [[0, 0], [0.5, 0.15], [1.1, 0.3], [1.7, -0.3], [2.4, 0.15], [3.1, 0], [3.4, 0]],
        lookY: [[0, 0], [0.4, 0.3, 'o'], [3.0, 0.3], [3.4, 0]],
        browR: [[0.2, 0], [0.45, 1], [3.0, 1], [3.3, 0]],
        browRy: [[0.2, 0], [0.45, -3.5], [3.0, -3.5], [3.3, 0]],
        browRrot: [[0.2, 0], [0.45, -5], [3.0, -5], [3.3, 0]],
        browL: [[0.2, 0], [0.45, 1], [3.0, 1], [3.3, 0]],
        browLy: [[0.2, 0], [0.45, -3.5], [3.0, -3.5], [3.3, 0]],
        browLrot: [[0.2, 0], [0.45, 5], [3.0, 5], [3.3, 0]],
        mO: [[0.2, 0], [0.42, 1, 'b'], [1.5, 1], [1.8, 0]],
        mw: [[1.7, 7], [2.0, 8.5], [3.0, 8.5], [3.4, 7]],
        my: [[1.7, 60], [2.0, 58], [3.0, 58], [3.4, 60]],
        mcy: [[1.7, 68], [2.0, 71], [3.0, 71], [3.4, 68]],
        mfill: [[1.7, 0], [2.0, 1], [3.0, 1], [3.4, 0]],
        cheek: [[0, 0.7], [0.5, 1], [3.0, 1], [3.4, 0.7]],
        armR: cat([[0, 22], [0.3, 22], [0.7, -10, 'b']], swing(1.0, 2.6, 3, -10, 6).slice(0), [[3.2, 22]]),
        armL: cat([[0, -22], [0.3, -22], [0.7, 10, 'b']], swing(1.0, 2.6, 3, 10, -6).slice(0), [[3.2, -22]]),
        sp1: [[0.55, 0], [0.9, 1, 'b'], [1.5, 1], [1.9, 0]],
        sp2: [[1.3, 0], [1.65, 1, 'b'], [2.3, 1], [2.7, 0]],
        sp3: [[2.0, 0], [2.35, 1, 'b'], [2.9, 1], [3.3, 0]],
    },
};
export const ANIMS = { idle, wave, celebration, thinking, sad, reward, empty, interest };
function part(p) {
    return { x: 0, y: 0, ox: 0, oy: 0, rot: 0, sx: 1, sy: 1, op: 1, ...p };
}
const DOT_IDX = [0, 1, 2, 3, 4, 5, 6, 7];
const CONF_IDX = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
export function poseToParts(p) {
    const arcOp = 1 - p.eyeRound;
    const mouthCurveOp = 1 - p.mO;
    const hw = p.mw;
    const mouthStrokeD = `M${(50 - hw).toFixed(2)} ${p.my.toFixed(2)} Q50 ${p.mcy.toFixed(2)} ${(50 + hw).toFixed(2)} ${p.my.toFixed(2)}`;
    const mouthD = mouthStrokeD + ' Z';
    const lx = p.lookX * 1.9, ly = p.lookY * 1.5;
    return {
        root: part({ y: p.y, ox: 50, oy: 89, rot: p.rot, sx: p.sx, sy: p.sy }),
        shadow: part({ ox: 50, oy: 92, sx: Math.max(0.6, 1 - p.y * 0.035) * (2 - p.sy), sy: 1, op: Math.max(0.3, 1 + p.y * 0.045) }),
        armR: part({ ox: 78, oy: 54, rot: p.armR }),
        armL: part({ ox: 22, oy: 54, rot: p.armL }),
        eyesArc: part({ x: lx * 0.5, y: ly * 0.5, op: arcOp }),
        eyeL: part({ ox: 38, oy: 45, sy: p.eyeOpen, sx: 1, op: p.eyeRound }),
        eyeR: part({ ox: 62, oy: 45, sy: p.eyeOpen, sx: 1, op: p.eyeRound }),
        pupilL: part({ x: lx, y: ly }),
        pupilR: part({ x: lx, y: ly }),
        browR: part({ y: p.browRy, ox: 62, oy: 38, rot: p.browRrot, op: p.browR }),
        browL: part({ y: p.browLy, ox: 38, oy: 38, rot: p.browLrot, op: p.browL }),
        mouthO: part({ ox: 50, oy: 62, sx: Math.max(0.001, p.mO), sy: Math.max(0.001, p.mO), op: p.mO }),
        cheeks: part({ op: p.cheek }),
        sp1: part({ ox: 16, oy: 28, sx: p.sp1, sy: p.sp1, rot: p.sp1 * 25, op: p.sp1 }),
        sp2: part({ ox: 84, oy: 24, sx: p.sp2, sy: p.sp2, rot: -p.sp2 * 25, op: p.sp2 }),
        sp3: part({ ox: 90, oy: 54, sx: p.sp3, sy: p.sp3, rot: p.sp3 * 20, op: p.sp3 }),
        qm: part({ x: 0, y: p.qmY, ox: 76, oy: 16, rot: p.qmRot, sx: p.qm, sy: p.qm, op: Math.min(1, p.qm * 1.4) }),
        thumb: part({ ox: 93, oy: 52, sx: p.thumb, sy: p.thumb, op: p.thumb }),
        tear: part({ y: 11 * p.tear * p.tear, op: Math.min(1, p.tear * 14) * (1 - Math.max(0, (p.tear - 0.78) / 0.22)) }),
        trophy: part({ ox: 7, oy: 66, sx: p.trophy, sy: p.trophy, y: 0, op: Math.min(1, p.trophy * 3) }),
        bub: part({ ox: 8, oy: 64, sx: p.bub, sy: p.bub, op: Math.min(1, p.bub * 3) }),
        tongue: part({ op: p.mfill }),
        dots: DOT_IDX.map((i) => {
            const a = ((i * 45 + p.dotsRot) * Math.PI) / 180;
            const k = i / 7;
            return part({ x: 86 + Math.cos(a) * 8.5, y: 20 + Math.sin(a) * 8.5, sx: 0.55 + k * 0.9, sy: 0.55 + k * 0.9, op: p.dots * (0.25 + 0.75 * k) });
        }),
        confetti: CONF_IDX.map((i) => {
            const t = p.conf;
            const ang = ((-90 + (((i * 47) % 150) - 75)) * Math.PI) / 180;
            const sp = 30 + ((i * 13) % 22);
            return part({
                x: 50 + Math.cos(ang) * sp * t * 1.25, y: 22 + Math.sin(ang) * sp * t + 50 * t * t,
                ox: 0, oy: 0, rot: i * 41 + t * 420 * (i % 2 ? 1 : -1),
                op: t <= 0.001 ? 0 : 1 - Math.max(0, (t - 0.6) / 0.4),
            });
        }),
        mouthD,
        mouthStrokeD,
        mouthFillOp: p.mfill,
        mouthCurveOp,
    };
}
