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
              if (x2 === x && y2 > y) {
                // hacky hack to prevent finding rectangles going to the "left" of the current point, which would be duplicates of rectangles already found
                continue;
              }
              const current2 = grid[y2][x2];
              if (current2 === "#") {
                const yDiff = Math.abs(y - y2);
                const xDiff = Math.abs(x - x2);
                if (y !== y2 || x !== x2) {
                  const pos1y = y;
                  const pos1x = x;
                  const pos2y = pos1y + yDiff;
                  const pos2x = pos1x + xDiff;
                  const pos3y = pos2y + xDiff;
                  const pos3x = pos2x - yDiff;
                  const pos4y = pos3y - yDiff;
                  const pos4x = pos3x - xDiff;

                  const isInBounds = (y, x) => y >= 0 && y < grid.length && x >= 0 && x < grid[y].length;

                  if (
                    isInBounds(pos1y, pos1x) &&
                    isInBounds(pos2y, pos2x) &&
                    isInBounds(pos3y, pos3x) &&
                    isInBounds(pos4y, pos4x) &&
                    grid[pos1y][pos1x] === "#" &&
                    grid[pos2y][pos2x] === "#" &&
                    grid[pos3y][pos3x] === "#" &&
                    grid[pos4y][pos4x] === "#"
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
