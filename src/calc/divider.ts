const eSeries: Record<number, number[]> = {
    12: [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2],
    24: [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1],
    48: [1.00, 1.05, 1.10, 1.15, 1.21, 1.27, 1.33, 1.40, 1.47, 1.54, 1.62, 1.69, 1.78, 1.87, 1.96, 2.05, 2.15, 2.26, 2.37, 2.49, 2.61, 2.74, 2.87, 3.01, 3.16, 3.32, 3.48, 3.65, 3.83, 4.02, 4.22, 4.42, 4.64, 4.87, 5.11, 5.36, 5.62, 5.90, 6.19, 6.49, 6.81, 7.15, 7.50, 7.87, 8.25, 8.66, 9.09, 9.53],
    96: [1.00, 1.02, 1.05, 1.07, 1.10, 1.13, 1.15, 1.18, 1.21, 1.24, 1.27, 1.30, 1.33, 1.37, 1.40, 1.43, 1.47, 1.50, 1.54, 1.58, 1.62, 1.65, 1.69, 1.74, 1.78, 1.82, 1.87, 1.91, 1.96, 2.00, 2.05, 2.10, 2.15, 2.21, 2.26, 2.32, 2.37, 2.43, 2.49, 2.55, 2.61, 2.67, 2.74, 2.80, 2.87, 2.94, 3.01, 3.09, 3.16, 3.24, 3.32, 3.40, 3.48, 3.57, 3.65, 3.74, 3.83, 3.92, 4.02, 4.12, 4.22, 4.32, 4.42, 4.53, 4.64, 4.75, 4.87, 4.99, 5.11, 5.23, 5.36, 5.49, 5.62, 5.76, 5.90, 6.04, 6.19, 6.34, 6.49, 6.65, 6.81, 6.98, 7.15, 7.32, 7.50, 7.68, 7.87, 8.06, 8.25, 8.45, 8.66, 8.87, 9.09, 9.31, 9.53, 9.76],
};

export const series = [12, 24, 48, 96];

export function resistorValues(series: number, min: number, max: number) {
  // Unit conversion can round an inclusive endpoint, e.g. 8.06 kohm.
  const lower = min - min * Number.EPSILON;
  const upper = Math.min(max + max * Number.EPSILON, Number.MAX_VALUE);
  if (!(lower > 0 && max > 0 && upper >= lower)) throw new Error('Use a positive range, smallest value first.');

  const values: number[] = [];
  for (let decade = Math.floor(Math.log10(lower)); decade <= Math.floor(Math.log10(upper)); decade++) {
    for (const base of eSeries[series]) {
      const resistance = Number(`${base}e${decade}`);
      if (resistance >= lower && resistance <= upper) values.push(resistance);
    }
  }
  if (!values.length) throw new Error('No E-series values in this range.');
  return values;
}

export function voltage(r1: number, r2: number, input: number) {
  return input / (1 + r1 / r2);
}

export function bestPair(values: number[], input: number, target: number) {
  const sorted = [...values].sort((a, b) => a - b);
  let best = { r1: sorted[0], r2: sorted[0], error: Infinity };
  if (input === 0) return best;

  // The divider ratio is monotonic in r2; only check the two nearest values.
  for (const r1 of sorted) {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (voltage(r1, sorted[mid], 1) < target / input) lo = mid + 1;
      else hi = mid;
    }
    for (const r2 of sorted.slice(Math.max(0, lo - 1), lo + 1)) {
      const error = Math.abs(target - voltage(r1, r2, input));
      if (error < best.error) best = { r1, r2, error };
    }
  }
  return best;
}
