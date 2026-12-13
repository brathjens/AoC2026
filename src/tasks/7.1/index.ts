import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: "10185,13797", // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const rows = lines(input);
    const directions = new Map<string, string>();
    for (const row of rows) {
      const [point, direction] = row.split(" is ");
      directions.set(point, direction);
    }
    console.log(directions);
    const targetPoint = derivePosition(directions, "SHOVEL");
    console.log(targetPoint);
    return targetPoint;
  },
});
function derivePosition(directions: Map<string, string>, key: string): string {
  const pointDefiniton = directions.get(key) || "";
  if (pointDefiniton.indexOf("from") !== -1) {
    const x = pointDefiniton?.split(" from ");
    const y1 = derivePosition(directions, x[1]);
    const [subX, subY] = y1.split(",");
    const [movX, movY] = x[0].split(",");

    return parseInt(subX) + parseInt(movX) + "," + (parseInt(subY) + parseInt(movY));
  } else if (pointDefiniton.indexOf("between") !== -1) {
    const x = pointDefiniton.split("between ");
    const y = x[1].split(" ");
    const y1 = derivePosition(directions, y[0]);
    const y2 = derivePosition(directions, y[2]);
    const [y1x, y1y] = y1.split(",");
    const [y2x, y2y] = y2.split(",");
    return (parseInt(y1x) + parseInt(y2x)) / 2 + "," + (parseInt(y1y) + parseInt(y2y)) / 2;
  } else {
    // at x,y
    const x = pointDefiniton.split("at ");
    return x[1];
  }
}
