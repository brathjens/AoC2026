import fs from 'fs';
import path from 'path';

/*
 * New day: copy this folder to src/tasks/<day>.<part> (e.g. 3.1), paste the
 * puzzle input into `source` and the example into `sample`, then run
 *   yarn dev -t 3.1 -d   (sample)
 *   yarn dev -t 3.1      (real input)
 */

// Answer the puzzle text gives for the sample. Checked automatically with -d.
const EXPECTED_SAMPLE: number | string | undefined = undefined;

// Values that differ between sample and real input (grid size, step count, ...).
const CONFIG = {
    sample: {},
    source: {},
};

export default function task(debug = false) {
    // Never hardcode the day: derive it from the folder name (copy-paste safe).
    const day = path.basename(__dirname);
    const input = readInput(day, debug);
    const config = debug ? CONFIG.sample : CONFIG.source;

    console.time('executionTime'); // time the solving only, not file IO
    const result = solve(input, config, debug);
    console.timeEnd('executionTime');

    console.log(`Result: ${result}`);
    if (debug && EXPECTED_SAMPLE !== undefined) {
        console.log(result === EXPECTED_SAMPLE ? '✅ sample matches' : `❌ expected ${EXPECTED_SAMPLE}`);
    }
}

function solve(input: string, config: typeof CONFIG.sample, debug: boolean): number | string {
    const lines = input.split('\n');
    if (debug) console.log(lines); // only log input for the sample, real input is huge

    // TODO solve this
    return 0;
}

// ---------- helpers: delete what you don't need ----------

/** Reads sample/source for the day. Part 2 falls back to part 1's file, so you don't have to copy the input. */
function readInput(day: string, debug: boolean): string {
    const file = debug ? 'sample' : 'source';
    const candidates = [...new Set([day, day.replace(/\.\d+$/, '.1')])].map((d) => path.join('src', 'tasks', d, file));
    const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).size > 0);
    if (!found) throw new Error(`No input found, tried: ${candidates.join(', ')}`);
    return fs.readFileSync(found, 'utf8').trimEnd(); // drop trailing newline -> no empty last line
}

/** All integers in a string, including negatives. */
const ints = (s: string): number[] => (s.match(/-?\d+/g) ?? []).map(Number);

/** Numeric sort. Plain .sort() sorts as strings ("10" < "9")! */
const sortNum = (a: number, b: number) => a - b;

/** Character grid, access as grid[y][x]. */
const toGrid = (input: string): string[][] => input.split('\n').map((l) => l.split(''));

/** N, E, S, W as [dy, dx]. Add diagonals if needed: [-1,-1], [-1,1], [1,-1], [1,1]. */
const DIRS: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]];

const inBounds = <T>(grid: T[][], y: number, x: number) =>
    y >= 0 && y < grid.length && x >= 0 && x < grid[y].length;

/** Use as Set/Map key for coordinates (arrays compare by reference!). */
const key = (y: number, x: number) => `${y},${x}`;

/** Wrap-around modulo that stays positive for negative numbers (-1 mod 5 = 4). */
const mod = (n: number, m: number) => ((n % m) + m) % m;

// Numbers above Number.MAX_SAFE_INTEGER (~9e15) lose precision: switch to BigInt (123n).

// Keep the compiler quiet about unused helpers in the template.
void [ints, sortNum, toGrid, DIRS, inBounds, key, mod];
