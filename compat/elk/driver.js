// LED Union MIT; see LICENSE. Power and brightness builders copied from src/lib/protocol/fff0.ts.
const f=(...b)=>new Uint8Array(b);const isIntro=(name)=>/INTRO/i.test(name);const LIGHT_MODE_ALL=0xff;const pct=v=>Math.max(0,Math.min(100,Math.round(v)));export const driver={
  power(on, name) {
    const v = on ? (isIntro(name) ? 0xff : 0x01) : 0x00
    return f(0x7e, 0x04, 0x04, v, 0x00, on ? 0x01 : 0x00, 0xff, 0x00, 0xef)
  },
  brightness: (v) =>
    f(0x7e, 0x04, 0x01, pct(v), LIGHT_MODE_ALL, 0xff, 0xff, 0x00, 0xef),
};