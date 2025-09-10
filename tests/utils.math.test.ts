import { euclideanDistance, mean, meanAccurate, median, movingAverage, stdDev, sum } from 'src/utils/math';

describe('utils/math', () => {
  test('sum and mean', () => {
    const xs = [1, 2, 3, 4, 5];
    expect(sum(xs)).toBe(15);
    expect(mean(xs)).toBe(3);
    expect(meanAccurate(xs)).toBeCloseTo(3);
  });

  test('median and stdDev', () => {
    const xs = [2, 4, 4, 4, 5, 5, 7, 9];
    expect(median(xs)).toBe(4.5);
    // Sample standard deviation should be ~2.1381 for this dataset
    expect(stdDev(xs, true)).toBeCloseTo(2.1380899353, 5);
  });

  test('movingAverage', () => {
    const xs = [1, 2, 3, 4, 5];
    expect(movingAverage(xs, 2)).toEqual([1.5, 2.5, 3.5, 4.5]);
  });

  test('euclideanDistance', () => {
    expect(euclideanDistance([0, 0], [3, 4])).toBe(5);
  });
});
