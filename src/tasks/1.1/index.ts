import path from 'path';
import fs from 'fs';

export default function task1_1(debug: boolean) {
    const day = path.basename(__dirname);
    let filename = `src/tasks/${day}/source`;
    if (debug) {
        filename = `src/tasks/${day}/sample`;
    }
    fs.readFile(filename, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return;
        }
        const original = data.match(/(\d[\d\.]*)/g) || [];
        let left = [];
        let right = [];
        for (let i = 1; i <= original.length; i++) {
            i % 2 === 0 ? right.push(original[i - 1]) : left.push(original[i - 1]);
        }
        left.sort();
        right.sort();
        let result = 0;
        for (let i = 0; i < left.length; i++) {
            result += Math.abs(parseInt(left[i]) - parseInt(right[i]));
        }
        console.log(result);
    });
}
