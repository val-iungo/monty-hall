import { randomIndex } from "./utils.js";

function playGame() {
    const carIndex = randomIndex();
    const originalChoice = randomIndex();
    const doorToOpen = randomIndex(3, [carIndex, originalChoice]);
    const switchedChoice = [0, 1, 2].find(
        (door) => door !== originalChoice && door !== doorToOpen,
    );

    return {
        staysWin: originalChoice === carIndex,
        switchesWin: switchedChoice === carIndex,
    };
}

const TOTAL = 1_000_000;
let sticking = 0;
let switching = 0;

for (let _ = 0; _ < TOTAL; _++) {
    const result = playGame();
    sticking += result.staysWin;
    switching += result.switchesWin;
}

console.log(
    `Probability to win a car sticking with the original choice: ${sticking / TOTAL}`,
);
console.log(
    `Probability to win a car switching the original choice: ${switching / TOTAL}`,
);
console.log("Theoretical probability when staying: 1/3");
console.log("Theoretical probability when switching: 2/3");
