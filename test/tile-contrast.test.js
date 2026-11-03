import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = ['global.css', 'tiles.css']
  .map((name) => readFileSync(new URL(`../src/lib/styles/${name}`, import.meta.url), 'utf8'))
  .join('\n');
const tokens = new Map(
  [...source.matchAll(/^\s*(--[\w-]+)\s*:\s*([^;]+);/gm)].map((match) => [
    match[1],
    match[2].trim()
  ])
);
const levels = ['2', '4', '8', '16', '32', '64', '128', '256', '512', '1024', '2048', 'super'];

function resolve(name, visited = new Set()) {
  if (visited.has(name)) throw new Error(`Circular token reference: ${name}`);
  visited.add(name);
  const value = tokens.get(name);
  if (!value) throw new Error(`Missing color token: ${name}`);
  const reference = /^var\((--[\w-]+)\)$/.exec(value);
  if (reference) return resolve(reference[1], visited);
  if (!/^#[0-9a-f]{6}$/i.test(value))
    throw new Error(`Expected an opaque RGB hex color: ${name}=${value}`);
  return value;
}

// WCAG relative luminance uses linear sRGB, not an average of RGB channels.
function luminance(hex) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe('2048 tile color tokens', () => {
  it('uses twelve distinct tile backgrounds for 2 through 2048 and larger tiles', () => {
    expect(new Set(levels.map((level) => resolve(`--tile-${level}`))).size).toBe(12);
  });

  it.each(levels)('tile %s text meets 4.5:1 contrast on its background', (level) => {
    const foreground = resolve(`--tile-ink-${level}`);
    const background = resolve(`--tile-${level}`);
    const ratio = contrast(foreground, background);
    expect(
      ratio,
      `${level}: ${foreground} on ${background} has contrast ${ratio.toFixed(3)}:1`
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('contrast calculation reproduces known black/white and identical-color boundaries', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 8);
    expect(contrast('#202923', '#202923')).toBe(1);
    expect(contrast('#ffffff', '#000000')).toBeCloseTo(21, 8);
  });
});
