import { car, door, goat, printArt } from "./ascii.js";
import { randomIndex } from "./utils.js";

function montyhall() {
    // FIRST CHOICE
    let doors = [door(1), door(2), door(3)];
    const carIndex = randomIndex();

    printArt(doors);
    const firstChoice = parseInt(prompt("Choose a door: 1, 2, or 3\n")) - 1;

    // SECOND CHOICE
    const doorToOpen = randomIndex(3, [carIndex, firstChoice]) + 1;
    doors[doorToOpen - 1] = goat;
    const closedDoors = [1, 2, 3].toSpliced(doorToOpen - 1, 1).join(", or ");

    printArt(doors);
    const finalChoice = parseInt(
        prompt(
            `There was a goat behind door ${doorToOpen}.
You chose door ${firstChoice}, would you like to change? Choose ${closedDoors}\n`,
        ),
    ) - 1;

    // REVEAL
    doors = [goat, goat, goat];
    doors[carIndex] = car;

    printArt(doors);
    console.log(`You've won a ${finalChoice === carIndex ? "car!" : "goat!"}`);
}

montyhall();
