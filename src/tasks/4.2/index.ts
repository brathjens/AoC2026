import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 16, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    let solution = 0;

    const rows = lines(input);
    const row = rows.join("");
    for (let patternlength = 1; patternlength < row.length; patternlength++) {
      let isValidPattern = true;
      for (let i = 0; i < row.length % patternlength; i++) {
        if (solution > 0) break;
        if (patternlength === 16) console.log("Testing pattern length:", patternlength, "i:", i);
        let posChar = "?";
        for (let j = 0; j < row.length; j++) {
          let posInPattern = j * patternlength + i;
          if (posInPattern >= row.length) continue;
          let charToCompare = row[j * patternlength + i];
          if (posChar !== "?" && charToCompare !== "?" && posChar !== charToCompare) {
            isValidPattern = false;
            break;
          }
          if (charToCompare !== "?") {
            posChar = charToCompare;
          }
        }
        if (isValidPattern && i === (row.length % patternlength) - 1) {
          solution = patternlength;
          break;
        }
      }
    }

    return solution;
  },
});
