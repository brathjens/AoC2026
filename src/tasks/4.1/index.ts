import { task, lines } from "../../helpers";

const allowedColors = ["r", "o", "y", "g", "b", "v"];
export default task(__dirname, {
  sampleAnswer: 16, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    let solution = 0;

    const rows = lines(input);
    for (const row of rows) {
      // find the shortest string that works (repeatedly) for the row
      // ? are items we can set whatever we want
      // our pattern will be repeated until the length of the row is reached
      let printPattern: string = findPrintPattern(row, "");
      solution += printPattern.length;
    }
    return solution;
  },
});
function findPrintPattern(row: string, testPattern: string): string {
  let printPattern = testPattern;
  // check if the current printPattern can be repeated to match the row
  if (printPattern.length > 0) {
    if (checkMatching(printPattern, row)) {
      return printPattern;
    }
  }

  for (let i = printPattern.length; i < row.length; i++) {
    const char = row[i];
    if (char === "?") {
      let printPatternV = findPrintPattern(row, printPattern + "v");
      let printPatternB = findPrintPattern(row, printPattern + "b");
      let printPatternG = findPrintPattern(row, printPattern + "g");
      let printPatternY = findPrintPattern(row, printPattern + "y");
      let printPatternO = findPrintPattern(row, printPattern + "o");
      let printPatternR = findPrintPattern(row, printPattern + "r");
      const patterns = [printPatternV, printPatternB, printPatternG, printPatternY, printPatternO, printPatternR];
      patterns.sort((a, b) => a.length - b.length);
      printPattern = patterns[0]; // take the shortest pattern
      if (checkMatching(printPattern, row)) {
        return printPattern;
      }
    } else {
      printPattern = findPrintPattern(row, printPattern + char);
      if (checkMatching(printPattern, row)) {
        return printPattern;
      }
    }
  }
  return printPattern;
}

function checkMatching(printPattern: string, row: string) {
  const repeatedPattern = printPattern.repeat(Math.ceil(row.length / printPattern.length)).slice(0, row.length);
  let match = true;
  for (let i = 0; i < row.length; i++) {
    if (row[i] !== "?" && row[i] !== repeatedPattern[i]) {
      match = false;
      break;
    }
  }
  return match;
}
