export const goat = `
 _____________________ 
|                     |
|                     |
|                     |
|                     |
|                     |
|    (_(              |
|    /_/'_____/)      |
|    "  |      |      |
|       |""""""|      |
|_____________________|
`;

export const car = `
 _____________________ 
|                     |
|                     |
|                     |
|                     |
|                     |
|      .--------.     |
| ____/_____|___ \\___ |
|O    _   - |   _   ,*|
| '--(_)-------(_)--' |
|_____________________|
`;

export const door = (number) => `
 _____________________ 
|                     |
|                     |
|       _______       |
|      |       |      |
|      |   ${number}   |      |
|      |       |      |
|      |_______|      |
|              O      |
|                     |
|_____________________|
`;

export function printArt(drawings) {
    const drawingsSplit = drawings.map((drawing) => drawing.split("\n"));
    for (const row in drawingsSplit[0]) {
        console.log(
            drawingsSplit.map((drawing) => drawing[row]).join(
                " ".repeat(drawingsSplit[0].length),
            ),
        );
    }
}
