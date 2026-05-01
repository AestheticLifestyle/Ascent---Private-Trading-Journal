// ──────────────────────────────────────────────────────────────
// TECHNICAL INDICATOR LIBRARY
// Pure functions, no side effects. Used by both the main component
// and the candles hook. Move more here as you add indicators.
// ──────────────────────────────────────────────────────────────

export const ema = (data, period) => {
  const k = 2 / (period + 1);
  let prev = data[0];
  return data.map((v, i) => {
    if (i === 0) return v;
    prev = v * k + prev * (1 - k);
    return prev;
  });
};

export const sma = (data, period) =>
  data.map((_, i) => {
    if (i < period - 1) return null;
    const slice = data.slice(i - period + 1, i + 1);
    return slice.reduce((a, b) => a + b, 0) / period;
  });

export const stdDev = (data, period) =>
  data.map((_, i) => {
    if (i < period - 1) return null;
    const slice = data.slice(i - period + 1, i + 1);
    const mean = slice.reduce((a, b) => a + b, 0) / period;
    const variance = slice.reduce((a, b) => a + (b - mean) ** 2, 0) / period;
    return Math.sqrt(variance);
  });

export const rsi = (data, period = 14) => {
  const gains = [0],
    losses = [0];
  for (let i = 1; i < data.length; i++) {
    const d = data[i] - data[i - 1];
    gains.push(Math.max(d, 0));
    losses.push(Math.max(-d, 0));
  }
  const result = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      result.push(50);
      continue;
    }
    const avgG = gains.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0) / period;
    const avgL = losses.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0) / period;
    const rs = avgL === 0 ? 100 : avgG / avgL;
    result.push(100 - 100 / (1 + rs));
  }
  return result;
};

/**
 * Takes a closes array and returns a fully-decorated series with all
 * indicators attached. Used by both the simulated generator and the
 * real-data candles hook.
 */
export const buildSeries = (closes) => {
  const ema20 = ema(closes, 20);
  const ema50 = ema(closes, 50);
  const sma20 = sma(closes, 20);
  const sd20 = stdDev(closes, 20);
  const rsiArr = rsi(closes, 14);
  const ema12 = ema(closes, 12);
  const ema26 = ema(closes, 26);
  const macdLine = closes.map((_, i) => ema12[i] - ema26[i]);
  const signalLine = ema(macdLine, 9);
  const hist = macdLine.map((v, i) => v - signalLine[i]);

  return closes.map((c, i) => ({
    i,
    t: i,
    close: c,
    ema20: ema20[i],
    ema50: ema50[i],
    sma20: sma20[i],
    bbUp: sma20[i] !== null ? sma20[i] + 2 * sd20[i] : null,
    bbLo: sma20[i] !== null ? sma20[i] - 2 * sd20[i] : null,
    rsi: rsiArr[i],
    macd: macdLine[i],
    signal: signalLine[i],
    hist: hist[i],
  }));
};

/**
 * Signal evaluator — triple confluence of EMA cross, RSI, and MACD.
 * Returns direction, confidence, and entry/stop/tp levels.
 */
export const evaluateSignal = (series, price) => {
  const last = series[series.length - 1];
  const prev = series[series.length - 2];
  const emaSpread = last.ema20 - last.ema50;
  const emaSpreadPrev = prev.ema20 - prev.ema50;
  const emaSignal = emaSpread > 0 ? "BULL" : "BEAR";
  const emaCrossFresh = Math.sign(emaSpread) !== Math.sign(emaSpreadPrev);

  const rsiVal = last.rsi;
  const rsiSignal = rsiVal < 35 ? "BULL" : rsiVal > 70 ? "BEAR" : "NEUTRAL";

  const macdSignal =
    last.hist > 0 && last.hist > prev.hist
      ? "BULL"
      : last.hist < 0 && last.hist < prev.hist
      ? "BEAR"
      : "NEUTRAL";

  const scores = [emaSignal, rsiSignal, macdSignal];
  const bullCount = scores.filter((s) => s === "BULL").length;
  const bearCount = scores.filter((s) => s === "BEAR").length;

  let direction = "NEUTRAL";
  let confidence = 0;
  if (bullCount >= 2 && bearCount === 0) {
    direction = "LONG";
    confidence = bullCount / 3;
  } else if (bearCount >= 2 && bullCount === 0) {
    direction = "SHORT";
    confidence = bearCount / 3;
  } else {
    confidence = 0.33;
  }

  const atr = price * 0.015;
  const entry = price;
  const stop = direction === "LONG" ? entry - atr * 1.2 : entry + atr * 1.2;
  const tp1 = direction === "LONG" ? entry + atr * 2 : entry - atr * 2;
  const tp2 = direction === "LONG" ? entry + atr * 3.5 : entry - atr * 3.5;

  return {
    direction,
    confidence,
    ema: { signal: emaSignal, fresh: emaCrossFresh, value: emaSpread },
    rsi: { signal: rsiSignal, value: rsiVal },
    macd: { signal: macdSignal, value: last.hist },
    levels: { entry, stop, tp1, tp2 },
  };
};

// Deterministic pseudo-random for simulation mode
export const mulberry32 = (seed) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const generateSimulatedSeries = (asset, bars = 120) => {
  const rand = mulberry32(asset.seed);
  const closes = [];
  let price = asset.price * 0.92;
  for (let i = 0; i < bars; i++) {
    const shock = (rand() - 0.5) * 2 * asset.vol;
    price = price * (1 + shock + asset.trend);
    closes.push(price);
  }
  const drift = asset.price - closes[closes.length - 1];
  for (let i = 0; i < closes.length; i++) {
    closes[i] += drift * (i / (closes.length - 1));
  }
  return buildSeries(closes);
};
