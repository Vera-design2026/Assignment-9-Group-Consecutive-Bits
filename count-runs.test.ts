import { expect, test } from 'vitest';
import { countRuns } from './count-runs';

test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});

test(' all zeros into one run', () => {
    expect(countRuns('0000')).toEqual([{ bit: "0", count: 4 }]);
});

test('Four runs of length one', () => {
    expect(countRuns('1010')).toEqual([
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
    ]);
});

test('single bit makes one run', () => {
    expect(countRuns('1')).toEqual([{ bit: '1', count: 1 }]);
});
test('empty string returns', () => {
    expect(countRuns('')).toEqual([]);
});