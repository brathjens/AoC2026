import fs from 'fs';
import path from 'path';

type Answer = number | string | bigint;

interface Task {
    /** Answer the puzzle text gives for the sample. Only checked with -d, a normal run just prints the result. */
    sampleAnswer?: Answer;
    /** `debug` is true when running the sample (-d): use it for sample-specific values like grid size. */
    solve: (input: string, debug: boolean) => Answer;
}

/**
 * Wraps a solve function into a CLI task: reads sample/source for the day
 * (derived from the folder name), times only the solving, prints the result
 * and checks it against `sampleAnswer` when running the sample.
 */
export function task(dirname: string, { sampleAnswer, solve }: Task) {
    return (debug = false) => {
        const day = path.basename(dirname);
        const input = readInput(day, debug);

        console.time('executionTime');
        const result = solve(input, debug);
        console.timeEnd('executionTime');

        console.log(`Result: ${result}`);
        if (debug && sampleAnswer !== undefined) {
            console.log(result === sampleAnswer ? "✅ sample matches" : `❌ expected ${sampleAnswer} for the sample`);
        }
    };
}

/** Reads sample/source for the day. Part 2 falls back to part 1's file, so you don't have to copy the input. */
export function readInput(day: string, debug: boolean): string {
    const file = debug ? 'sample' : 'source';
    const candidates = [...new Set([day, day.replace(/\.\d+$/, '.1')])].map((d) =>
        path.join('src', 'tasks', d, file),
    );
    const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).size > 0);
    if (!found) throw new Error(`No input found, tried: ${candidates.join(', ')}`);
    return fs.readFileSync(found, 'utf8').trimEnd(); // drop trailing newline -> no empty last line
}

/** Lines of the input. */
export const lines = (input: string): string[] => input.split('\n');

/** All integers in a string, including negatives. */
export const ints = (s: string): number[] => (s.match(/-?\d+/g) ?? []).map(Number);

/** Numeric sort comparator. Plain .sort() sorts as strings ("10" < "9")! */
export const sortNum = (a: number, b: number) => a - b;

/** Character grid, access as grid[y][x]. */
export const toGrid = (input: string): string[][] => lines(input).map((l) => l.split(''));

/** N, E, S, W as [dy, dx]. */
export const DIRS: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]];

/** DIRS plus diagonals. */
export const DIRS8: [number, number][] = [...DIRS, [-1, -1], [-1, 1], [1, -1], [1, 1]];

export const inBounds = <T>(grid: T[][], y: number, x: number) =>
    y >= 0 && y < grid.length && x >= 0 && x < grid[y].length;

/** Use as Set/Map key for coordinates (arrays compare by reference!). */
export const key = (y: number, x: number) => `${y},${x}`;

/** Wrap-around modulo that stays positive for negative numbers (-1 mod 5 = 4). */
export const mod = (n: number, m: number) => ((n % m) + m) % m;

// Numbers above Number.MAX_SAFE_INTEGER (~9e15) lose precision: switch to BigInt (123n).
