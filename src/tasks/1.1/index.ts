import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 186276, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const rows = lines(input);
    const numberStats: Map<number, { number: number; count: number }> =
      new Map();
    for (const row of rows) {
      const oldnumber = numberStats.get(Number.parseInt(row))?.count ?? 0;
      const newCount = oldnumber + 1;
      numberStats.set(Number.parseInt(row), {
        number: Number.parseInt(row),
        count: newCount,
      });
    }

    // console.log(numberStats);
    const x = Array.from(numberStats.entries()).sort(
      (a, b) => b[1].count - a[1].count,
    );
    console.log("x", x);
    console.log("x0", x[0]);
    console.log("x0", x[0][1].number);
    const result = x[0][1].number * x[1][1].number * x[2][1].number;
    console.log("result", result);
    return result;
  },
});
