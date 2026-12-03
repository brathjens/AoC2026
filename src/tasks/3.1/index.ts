import { task, toGrid } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 1, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const grid = toGrid(input);
    let found = 0;
    for (let y = 0; y < grid.length - 1; y++) {
      for (let x = 0; x < grid[y].length - 1; x++) {
        const current = grid[y][x];
        if (current === "#") {
          for (let y2 = y; y2 < grid.length; y2++) {
            for (let x2 = x; x2 < grid[y2].length; x2++) {
              const current2 = grid[y2][x2];
              if (current2 === "#") {
                const yDiff = Math.abs(y - y2);
                const xDiff = Math.abs(x - x2);
                if (y !== y2 && x !== x2 && xDiff === yDiff) {
                  if (
                    grid[y][x] === "#" &&
                    grid[y][x + xDiff] === "#" &&
                    grid[y + yDiff][x] === "#" &&
                    grid[y + yDiff][x + xDiff] === "#"
                  ) {
                    found++;
                  }
                }
              }
            }
          }
        }
      }
    }
    return found;
  },
});
