# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), written in TypeScript.

Each puzzle part lives in its own folder and is run through a small CLI that loads the input, times the solution and prints the answer.

## Setup

Requires Node.js and Yarn (the Yarn version is pinned in the repo).

```sh
yarn install
```

## Running a puzzle

```sh
yarn dev -t 1.1        # run day 1, part 1 against the real input
yarn dev -t 1.1 -d     # run it against the sample input and check the expected answer
```

- `-t <day.part>` selects the puzzle folder under `src/tasks/`.
- `-d` uses the `sample` input instead of `source`, and compares the result to the sample answer from the puzzle text.

To run the compiled version instead:

```sh
yarn build
yarn start -t 1.1
```

## Layout

```
src/
  index.ts          CLI entry point
  helpers.ts        shared utilities (input parsing, grids, directions, ...)
  tasks/
    _template/      copy this to start a new puzzle
    1.1/            day 1, part 1
    1.2/            day 1, part 2
```

Each task folder contains:

- `index.ts` – the solution
- `sample` – the example input from the puzzle text
- `source` – my personal puzzle input

## Starting a new day

1. Copy `src/tasks/_template` to `src/tasks/<day>.1`.
2. Paste the example into `sample` and your input into `source`.
3. Set `sampleAnswer` to the answer given in the puzzle text and write `solve`.
4. Check it with `-d`, then run it for real.

For part 2, create `<day>.2` the same way. If you leave its `sample` or `source` empty, it falls back to part 1's file, so you don't need to copy the input.
