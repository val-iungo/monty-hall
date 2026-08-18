import { car, door, goat, printArt } from "./ascii.js";
import { randomIndex } from "./utils.js";

function readDoorChoice(message, allowedChoices = [1, 2, 3]) {
    while (true) {
        const choice = Number.parseInt(prompt(message), 10);
        if (allowedChoices.includes(choice)) {
            return choice - 1;
        }
        console.log(`Please choose one of: ${allowedChoices.join(", ")}.`);
    }
}

function montyhall() {
    let doors = [door(1), door(2), door(3)];
    const carIndex = randomIndex();

    printArt(doors);
    const firstChoice = readDoorChoice("Choose a door: 1, 2, or 3\n");

    const doorToOpen = randomIndex(3, [carIndex, firstChoice]);
    doors[doorToOpen] = goat;
    const switchChoice = [0, 1, 2].find(
        (index) => index !== firstChoice && index !== doorToOpen,
    );
    const allowedFinalChoices = [firstChoice + 1, switchChoice + 1];

    printArt(doors);
    const finalChoice = readDoorChoice(
        `There was a goat behind door ${doorToOpen + 1}.\n` +
            `Stay with door ${firstChoice + 1} or switch to door ${switchChoice + 1}? ` +
            `Choose ${firstChoice + 1} to stay or ${switchChoice + 1} to switch.\n`,
        allowedFinalChoices,
    );

    doors = [goat, goat, goat];
    doors[carIndex] = car;

    printArt(doors);
    console.log(`You've won a ${finalChoice === carIndex ? "car!" : "goat!"}`);
}

montyhall();
