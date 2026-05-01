import { useEffect, useRef, useState } from "react";
import { buildSeries } from "../lib/indicators.js";

/**
 * Maintains a rolling history of simulated prices for each asset and derives a
 * decorated series (close + EMA/SMA/BB/RSI/MACD) from it. For each asset key
 * present in tickerPrices, we remember the last `maxPoints` values and build a
 * series from them. When fewer than `minPoints` ticks have been collected we
 * pad with the earliest price so indicators have enough data to settle.
 */
export function useRollingSeries(tickerPrices, { maxPoints = 120, minPoints = 20 } = {}) {
  // Per-asset rolling array of raw prices
  const historyRef = useRef({});
  // Force re-render on every tick so downstream memoization updates
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!tickerPrices) return;
    let dirty = false;
    for (const key of Object.keys(tickerPrices)) {
      const value = tickerPrices[key]?.price;
      if (value == null || Number.isNaN(value)) continue;
      const arr = historyRef.current[key] ?? [];
      const last = arr.length ? arr[arr.length - 1] : null;
      // Only append if the price actually changed (avoids flat-line noise
      // while still capturing every real tick)
      if (last !== value) {
        const nextArr = [...arr, value];
        if (nextArr.length > maxPoints) nextArr.shift();
        historyRef.current[key] = nextArr;
        dirty = true;
      }
    }
    if (dirty) setVersion((v) => v + 1);
  }, [tickerPrices, maxPoints]);

  /**
   * Returns a decorated series for the given asset key, padded to minPoints
   * so that indicator calculations don't explode with tiny arrays.
   */
  const getSeries = (assetKey) => {
    const arr = historyRef.current[assetKey] ?? [];
    if (arr.length === 0) return [];
    // Pad the beginning by repeating the first price so RSI/MACD/EMA have
    // enough data to settle. As real ticks arrive the padding shrinks.
    let padded = arr;
    if (arr.length < minPoints) {
      const padCount = minPoints - arr.length;
      padded = [...Array(padCount).fill(arr[0]), ...arr];
    }
    return buildSeries(padded);
  };

  return { getSeries, version };
}