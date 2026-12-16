import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles/theme.css', import.meta.url), 'utf8');
const palettes = new Map([['atlanta-default', tokenBlock(':root')]]);
for (const name of ['forest', 'sunset', 'mono']) palettes.set(name, { ...tokenBlock(':root'), ...tokenBlock(`html[data-theme='${name}']`) });

function tokenBlock(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`Missing token block: ${selector}`);
  return Object.fromEntries([...match[1].matchAll(/(--[\w-]+):\s*([\d ]+)\s*;/g)].map((item) => [item[1], item[2].trim().split(/\s+/).map(Number)]));
}
function luminance(channels) {
  const [r, g, b] = channels.map((channel) => channel / 255).map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05); }

let failed = false;
console.log('| Preset | Pair | Contrast | Result |\n|---|---|---:|---|');
for (const [name, tokens] of palettes) for (const foreground of ['primary', 'secondary', 'accent']) {
  const value = ratio(tokens[`--color-${foreground}`], tokens[`--color-${foreground}-contrast`]);
  const result = value >= 4.5 ? 'PASS' : 'FAIL';
  if (result === 'FAIL') failed = true;
  console.log(`| ${name} | ${foreground} / ${foreground}-contrast | ${value.toFixed(2)}:1 | ${result} |`);
}
if (failed) process.exitCode = 1;
