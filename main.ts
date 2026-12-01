// Last Words at 1 Percent — one line of last words from a phone at 1% battery.
//
// The joke: the phone did everything Low Power Mode asks — dimmed, slowed,
// begged — and its human still opened the camera at 1%. The punchline lands
// on the photo: the phone's dying wish is that the picture was worth it.
// The phone's own voice, a true detail about a dying battery (Low Power
// Mode dimming), and a fresh angle — no charger-begging, no promise to be
// good next time. One line, 129 characters, inside the 1–200 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dimmed, I slowed, I begged in Low Power Mode — and you still opened the camera at 1%. My last words: that photo better be good.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);
