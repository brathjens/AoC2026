import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: "dceacbed", // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const rows = lines(input);
    const [seedRow, startRow, lengthRow] = rows;
    const seed = seedRow.split(" ")[1];
    const start = parseInt(startRow.split(" ")[2]);
    const length = parseInt(lengthRow.split(" ")[2]);
    let startPos = 0;
    let passphraseHolder = seed;
    //for (let i = 0; i < 12; i++) {
    for (let i = 0; i < (start + length) / 2; i++) {
      const cloneString = passphraseHolder.substring(startPos, startPos + i + 1);
      //console.log(i, cloneString);
      passphraseHolder += [...cloneString].reverse().join("");
      //console.log(passphraseHolder);
      startPos++;
    }
    const secret = passphraseHolder.substring(start - 1, start + length - 1);
    return secret;
  },
});
