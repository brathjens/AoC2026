import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: 4268, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const commands = input.split(" ");
    const base = commands.length + 1;
    const commandLength = 3;
    let sum = 0;
    const allCombinations = [];
    for (let i = 0; i < Math.pow(commands.length + 1, commandLength); i++) {
      allCombinations.push(toBaseWithPadding(i, base, commandLength));
    }

    const resultSet = new Set<number>();
    for (const combination of allCombinations) {
      resultSet.add(calculateResult(combination, commands));
    }
    const x = [...resultSet];
    for (let i = 0; i < x.length; i++) {
      let item = x[i];
      if (!Number.isNaN(item)) {
        sum += item;
      }
    }
    return sum;
  },
});

function calculateResult(combination: string, commands: string[]): number {
  let result = "0";
  for (const command of combination) {
    const commandIndex = parseInt(command) - 1;
    const currentCommand = commands[commandIndex] ?? "noop";
    let match;
    switch (true) {
      case currentCommand.match(/\[(\d)\]/) !== null:
        match = currentCommand.match(/\[(\d)\]/);
        result += match![1];
        break;
      case currentCommand.match(/\[\/(\d)\]/) !== null:
        match = currentCommand.match(/\[\/(\d)\]/);
        result = "" + Math.floor(parseInt(result) / parseInt(match![1]));
        break;
      case currentCommand.match(/\[\*(\d)\]/) !== null:
        match = currentCommand.match(/\[\*(\d)\]/);
        result = "" + parseInt(result) * parseInt(match![1]);
        break;
      case currentCommand.match(/\[(\d)->(\d)\]/) !== null:
        match = currentCommand.match(/\[(\d)->(\d)\]/);
        result = result.replaceAll(match![1], match![2]);
        break;
      case currentCommand === "[oct]":
        result = Number(result).toString(8);
        break;
      case currentCommand === "[bksp]":
        result = result.substring(0, result.length - 1);
        //console.log("backspace");
        break;
      case currentCommand === "noop":
        break;
      default:
        console.log("Unhandled command:", currentCommand);
    }
  }
  return parseInt(result);
}

function toBaseWithPadding(i: number, base: number, length: number): any {
  return Number(i).toString(base).padStart(length, "0");
}
