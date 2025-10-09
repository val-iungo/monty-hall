import { randomIndex } from "./utils.js";

function montyhall(switchChoice) {
    const carIndex = randomIndex();
    let choice = randomIndex();

    const doorToOpen = randomIndex(3, [carIndex, choice]);
    if (switchChoice) {
        choice = [0, 1, 2].find((door) =>
            door !== choice && door !== doorToOpen
        );
    }

    return choice === carIndex;
}

const TOTAL = 1000000
let sticking = 0;
let switching = 0;
for (let _ = 0; _ < TOTAL; _++) {
    sticking += montyhall(false);
    switching += montyhall(true);
}
console.log(`Probability to win a car sticking with the original choice: ${sticking / TOTAL}`);
console.log(`Probability to win a car switching the original choice: ${switching / TOTAL}`);