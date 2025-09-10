import { mean as mathMean, median as mathMedian, std, sqrt } from 'mathjs';

export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0);
}

export function mean(xs: number[]): number {
  return xs.length ? (sum(xs) / xs.length) : NaN;
}

export function meanAccurate(xs: number[]): number {
  // Leverage mathjs for numerical stability
  return (mathMean as unknown as (a: number[]) => number)(xs);
}

export function median(xs: number[]): number {
  return (mathMedian as unknown as (a: number[]) => number)(xs);
}

export function stdDev(xs: number[], sample = true): number {
  return (std as unknown as (a: number[], b?: 'uncorrected' | 'biased' | 'unbiased') => number)(
    xs,
    sample ? 'unbiased' : 'uncorrected'
  );
}

export function movingAverage(xs: number[], windowSize: number): number[] {
  if (windowSize <= 0) throw new Error('windowSize must be positive');
  const result: number[] = [];
  for (let i = 0; i <= xs.length - windowSize; i++) {
    result.push(mean(xs.slice(i, i + windowSize)));
  }
  return result;
}

export function euclideanDistance(a: number[], b: number[]): number {
  if (a.length !== b.length) throw new Error('Vectors must be same length');
  const s = a.reduce((acc, ai, i) => acc + Math.pow(ai - b[i], 2), 0);
  return (sqrt as unknown as (n: number) => number)(s);
}

