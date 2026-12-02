export function countRuns(bits: string): { bit: string; count: number }[] {
    const runs = [];
    let currentBit = "";
    let count = 0;

    for (const bit of bits) {
        if (bit === currentBit) {
            count = count + 1;
        } else {
            if (count > 0) {
                runs.push({ bit: currentBit, count: count });
            }
            currentBit = bit;
            count = 1;
        }
    }

    if (count > 0) {
        runs.push({ bit: currentBit, count: count });
    }

    return runs;
}