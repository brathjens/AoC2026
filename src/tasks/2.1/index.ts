import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 16, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const runningOrder = ["r", "o", "y", "g", "b", "v"];
    const x = ("r" + input).split("");

    let fullDistance = 0;
    for (let i = 0; i < x.length - 1; i++) {
      const current = x[i];
      const next = x[i + 1];
      const travelDistance =
        (runningOrder.indexOf(next) - runningOrder.indexOf(current) + 6) % 6;
      fullDistance += travelDistance == 0 ? 6 : travelDistance;
    }
    return fullDistance;
  },
});
