import { describe, it, expect } from "vitest";
import {
  ema,
  sma,
  stdDev,
  rsi,
  buildSeries,
  evaluateSignal,
  generateSimulatedSeries,
  mulberry32,
} from "./indicators.js";

const makeBar = ({ ema20, ema50, rsi, hist }) => ({ ema20, ema50, rsi, hist });

describe("ema", () => {
  it("returns the same length as the input", () => {
    expect(ema([1, 2, 3, 4, 5], 3)).toHaveLength(5);
  });

  it("seeds the first value to the input's first value", () => {
    expect(ema([10, 20, 30], 5)[0]).toBe(10);
  });

  it("stays flat for constant input", () => {
    const out = ema([10, 10, 10, 10, 10], 3);
    expect(out.every((v) => Math.abs(v - 10) < 1e-9)).toBe(true);
  });
});

describe("sma", () => {
  it("returns null until the window is full", () => {
    const out = sma([1, 2, 3, 4, 5], 3);
    expect(out[0]).toBeNull();
    expect(out[1]).toBeNull();
    expect(out[2]).toBe(2);
    expect(out[3]).toBe(3);
    expect(out[4]).toBe(4);
  });
});

describe("stdDev", () => {
  it("returns sqrt of variance once the window is full", () => {
    const out = stdDev([1, 2, 3], 3);
    expect(out[0]).toBeNull();
    expect(out[1]).toBeNull();
    expect(out[2]).toBeCloseTo(Math.sqrt(2 / 3), 5);
  });

  it("is zero for constant input", () => {
    const out = stdDev([5, 5, 5, 5], 3);
    expect(out[2]).toBe(0);
    expect(out[3]).toBe(0);
  });
});

describe("rsi", () => {
  it("seeds the first `period` values at 50", () => {
    const out = rsi(Array.from({ length: 30 }, (_, i) => i), 14);
    for (let i = 0; i < 14; i++) expect(out[i]).toBe(50);
  });

  it("approaches 100 for monotonically rising prices", () => {
    const out = rsi(Array.from({ length: 17 }, (_, i) => i + 1), 14);
    expect(out[16]).toBeGreaterThan(95);
  });

  it("approaches 0 for monotonically falling prices", () => {
    const out = rsi(Array.from({ length: 17 }, (_, i) => 20 - i), 14);
    expect(out[16]).toBeLessThan(5);
  });
});

describe("buildSeries", () => {
  it("returns one decorated bar per close with all indicator fields", () => {
    const closes = Array.from({ length: 60 }, (_, i) => 100 + i);
    const out = buildSeries(closes);
    expect(out).toHaveLength(60);

    const last = out[out.length - 1];
    expect(last.close).toBe(159);
    for (const k of ["ema20", "ema50", "sma20", "bbUp", "bbLo", "rsi", "macd", "signal", "hist"]) {
      expect(last[k]).toBeDefined();
    }
  });
});

describe("evaluateSignal — direction & confidence", () => {
  it("returns LONG with full confidence when EMA, RSI, and MACD all agree bullish", () => {
    const series = [
      makeBar({ ema20: 99, ema50: 100, rsi: 30, hist: -1 }),
      makeBar({ ema20: 102, ema50: 100, rsi: 30, hist: 0.5 }),
    ];
    const r = evaluateSignal(series, 100);
    expect(r.direction).toBe("LONG");
    expect(r.confidence).toBeCloseTo(1, 5);
    expect(r.ema.fresh).toBe(true);
    expect(r.ema.signal).toBe("BULL");
    expect(r.rsi.signal).toBe("BULL");
    expect(r.macd.signal).toBe("BULL");
  });

  it("returns SHORT with full confidence when all three agree bearish", () => {
    const series = [
      makeBar({ ema20: 101, ema50: 100, rsi: 75, hist: 1 }),
      makeBar({ ema20: 98, ema50: 100, rsi: 75, hist: -0.5 }),
    ];
    const r = evaluateSignal(series, 100);
    expect(r.direction).toBe("SHORT");
    expect(r.confidence).toBeCloseTo(1, 5);
    expect(r.ema.signal).toBe("BEAR");
    expect(r.rsi.signal).toBe("BEAR");
    expect(r.macd.signal).toBe("BEAR");
  });

  it("returns LONG with 2/3 confidence when MACD is neutral", () => {
    const series = [
      makeBar({ ema20: 102, ema50: 100, rsi: 30, hist: 0 }),
      makeBar({ ema20: 102, ema50: 100, rsi: 30, hist: 0 }),
    ];
    const r = evaluateSignal(series, 100);
    expect(r.direction).toBe("LONG");
    expect(r.confidence).toBeCloseTo(2 / 3, 5);
    expect(r.macd.signal).toBe("NEUTRAL");
  });

  it("returns NEUTRAL when bull and bear signals are mixed", () => {
    const series = [
      makeBar({ ema20: 102, ema50: 100, rsi: 75, hist: -1 }),
      makeBar({ ema20: 102, ema50: 100, rsi: 75, hist: -1.5 }),
    ];
    const r = evaluateSignal(series, 100);
    expect(r.direction).toBe("NEUTRAL");
    expect(r.confidence).toBeCloseTo(0.33, 5);
  });

  it("flags a fresh EMA cross when the spread changes sign between bars", () => {
    const series = [
      makeBar({ ema20: 99, ema50: 100, rsi: 50, hist: 0 }),
      makeBar({ ema20: 101, ema50: 100, rsi: 50, hist: 0 }),
    ];
    expect(evaluateSignal(series, 100).ema.fresh).toBe(true);
  });

  it("does not flag a fresh cross when both bars sit on the same side", () => {
    const series = [
      makeBar({ ema20: 102, ema50: 100, rsi: 50, hist: 0 }),
      makeBar({ ema20: 103, ema50: 100, rsi: 50, hist: 0 }),
    ];
    expect(evaluateSignal(series, 100).ema.fresh).toBe(false);
  });
});

describe("evaluateSignal — levels", () => {
  it("places LONG stop below entry and TPs above", () => {
    const series = [
      makeBar({ ema20: 99, ema50: 100, rsi: 30, hist: -1 }),
      makeBar({ ema20: 102, ema50: 100, rsi: 30, hist: 0.5 }),
    ];
    const r = evaluateSignal(series, 100);
    const atr = 100 * 0.015;
    expect(r.levels.entry).toBe(100);
    expect(r.levels.stop).toBeCloseTo(100 - atr * 1.2, 5);
    expect(r.levels.tp1).toBeCloseTo(100 + atr * 2, 5);
    expect(r.levels.tp2).toBeCloseTo(100 + atr * 3.5, 5);
  });

  it("places SHORT stop above entry and TPs below, scaled by price", () => {
    const series = [
      makeBar({ ema20: 101, ema50: 100, rsi: 75, hist: 1 }),
      makeBar({ ema20: 98, ema50: 100, rsi: 75, hist: -0.5 }),
    ];
    const r = evaluateSignal(series, 200);
    const atr = 200 * 0.015;
    expect(r.levels.entry).toBe(200);
    expect(r.levels.stop).toBeCloseTo(200 + atr * 1.2, 5);
    expect(r.levels.tp1).toBeCloseTo(200 - atr * 2, 5);
    expect(r.levels.tp2).toBeCloseTo(200 - atr * 3.5, 5);
  });
});

describe("generateSimulatedSeries", () => {
  it("is deterministic for the same seed", () => {
    const asset = { price: 100, seed: 42, vol: 0.01, trend: 0.0001 };
    const a = generateSimulatedSeries(asset, 50);
    const b = generateSimulatedSeries(asset, 50);
    expect(a.map((d) => d.close)).toEqual(b.map((d) => d.close));
  });

  it("anchors the final bar to the asset's target price (drift correction)", () => {
    const asset = { price: 100, seed: 7, vol: 0.02, trend: 0.0001 };
    const out = generateSimulatedSeries(asset, 100);
    expect(out[out.length - 1].close).toBeCloseTo(100, 5);
  });
});

describe("mulberry32", () => {
  it("produces values in [0, 1)", () => {
    const rand = mulberry32(123);
    for (let i = 0; i < 100; i++) {
      const v = rand();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it("is deterministic for the same seed", () => {
    const seqA = Array.from({ length: 10 }, mulberry32(99));
    const seqB = Array.from({ length: 10 }, mulberry32(99));
    expect(seqA).toEqual(seqB);
  });
});
