// Headless test: stub the DOM, load the game's script, and verify that
// generated mazes are solvable (exit + all keys reachable) across seeds.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "game/index.html"), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

const ctxStub = new Proxy({}, {
  get: (t, p) => (p === "createRadialGradient"
    ? () => ({ addColorStop() {} })
    : () => {}),
  set: () => true,
});
const elStub = () => ({
  width: 720, height: 720, value: "21", textContent: "", innerHTML: "",
  className: "", classList: { add() {}, remove() {} },
  getContext: () => ctxStub, addEventListener() {},
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 720, height: 720 }),
});
const sandbox = {
  console, setInterval, clearInterval, setTimeout,
  document: { getElementById: elStub },
  addEventListener() {},
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(script + `
;globalThis.__t = { generate, bfsPath,
  get player(){ return player; }, get exit(){ return exit; },
  get keys(){ return keys; }, get gems(){ return gems; },
  set size(v){ size = v; } };`, sandbox);

const t = sandbox.__t;
let checked = 0;
for (const size of [15, 21, 29]) {
  t.size = size;
  for (let seed = 1; seed <= 40; seed++) {
    t.generate(seed * 104729);
    if (t.keys.length !== 3) throw new Error("expected 3 keys");
    for (const target of [t.exit, ...t.keys, ...t.gems]) {
      if (t.bfsPath(t.player, target).length === 0) {
        throw new Error(`unreachable target at size ${size} seed ${seed}`);
      }
    }
    checked++;
  }
}
console.log(`OK: ${checked} mazes generated; exit, 3 keys and all gems reachable in every one.`);
