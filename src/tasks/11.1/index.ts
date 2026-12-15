import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 3545n, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const rows = lines(input);
    let acc = 2026n;
    for (const row of rows) {
      const calc = row.substring(6);
      if (calc.indexOf("if") > -1) {
        // if calc
        const accPieces = calc.split(" ");
        if (accPieces[5] === ">" && acc <= BigInt(accPieces[6])) continue;
        if (accPieces[5] === "<" && acc >= BigInt(accPieces[6])) continue;
        if (accPieces[1] === "-") {
          acc = BigInt(accPieces[0]) - acc;
        } else {
          acc = BigInt(accPieces[2]) + acc;
        }
      } else {
        // regular calc
        const accPieces = calc.split(" ");
        if (accPieces[1] === "-") {
          acc = BigInt(accPieces[0]) - acc;
        } else {
          acc = BigInt(accPieces[2]) + acc;
        }
      }
    }

    return acc;
  },
});
