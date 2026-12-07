import { task, lines } from "../../helpers";

const knownNumbers = new Set<bigint>();

export default task(__dirname, {
  sampleAnswer: 35332647n, // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const commands = input.split(" ");
    const base = commands.length + 1;
    const commandLength = 8;
    let sum: bigint = 0n;

    for (let y = 0; y < commands.length; y++) {
      calculateResult(y + "", commands);
    }
    const x = [...knownNumbers];
    for (let i = 0; i < x.length; i++) {
      const item = x[i];
      sum = sum + item;
    }
    return sum;
  },
});

function calculateResult(combination: string, commands: string[]): void {
  let result = 0n;
  for (const command of combination) {
    const commandIndex = parseInt(command);
    const currentCommand = commands[commandIndex];
    let match;
    switch (true) {
      case currentCommand.match(/\[(\d)\]/) !== null:
        match = currentCommand.match(/\[(\d)\]/);
        if (result < 10000n) result = result === 0n ? BigInt(match![1]) : result * 10n + BigInt(match![1]);
        break;
      case currentCommand.match(/\[\/(\d)\]/) !== null:
        match = currentCommand.match(/\[\/(\d)\]/);
        result = BigInt(result) / BigInt(match![1]);
        break;
      case currentCommand.match(/\[\*(\d)\]/) !== null:
        match = currentCommand.match(/\[\*(\d)\]/);
        const newDisplay = BigInt(result) * BigInt(match![1]);
        if (newDisplay < 10000n) result = newDisplay;
        break;
      case currentCommand.match(/\[(\d)->(\d)\]/) !== null:
        match = currentCommand.match(/\[(\d)->(\d)\]/);
        result = BigInt(result.toString().replaceAll(match![1], match![2]));
        break;
      case currentCommand === "[oct]":
        const newDisplay1 = BigInt(BigInt(result).toString(8));
        if (newDisplay1 < 10000n) result = newDisplay1;
        break;
      case currentCommand === "[bksp]":
        result = BigInt(result.toString().substring(0, result.toString().length - 1));
        break;
      case currentCommand === "noop":
        break;
      default:
        console.log("Unhandled command:", currentCommand);
    }
  }
  if (knownNumbers.has(result)) return;
  if (result > 10000n) return;
  knownNumbers.add(result);
  for (let x = 0; x < commands.length; x++) {
    calculateResult(combination + x, commands);
  }
}

function toBaseWithPadding(i: number, base: number, length: number): any {
  return Number(i).toString(base).padStart(length, "0");
}
