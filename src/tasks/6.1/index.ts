import { task, lines } from "../../helpers";

export default task(__dirname, {
  sampleAnswer: "6", // from the puzzle text, only checked with -d
  solve: (input, debug) => {
    const rows = lines(input);
    const directionsGraph = new Map<string, Set<string>>();

    // build graph
    for (const row of rows) {
      const directions = row.split("-");
      directions[1].split(",").forEach((a) => {
        const directionsSet = directionsGraph.get(directions[0]) ?? new Set<string>();
        directionsSet.add(a);
        directionsGraph.set(directions[0], directionsSet);
        const directionsSetReverse = directionsGraph.get(a) ?? new Set<string>();
        directionsSetReverse.add(directions[0]);
        directionsGraph.set(a, directionsSetReverse);
      });
    }

    while (directionsGraph.size > 1) {
      // find all nodes that have 2 or 3 connections only, those are the outmost nodes
      const toRemoveNodes = [...directionsGraph]
        .filter((a) => {
          return a[1].size < 4;
        })
        .map((a) => {
          return a[0];
        });

      // remove them from the map
      toRemoveNodes.forEach((a) => {
        for (const value of directionsGraph.values()) {
          value.delete(a);
        }
        directionsGraph.delete(a);
      });

      console.log(directionsGraph.size);
    }
    return [...directionsGraph][0][0];
  },
});
