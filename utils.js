export function randomIndex(length = 3, excluded = []) {
    let index;
    do {
        index = Math.floor(Math.random() * length);
    } while (excluded.includes(index));
    return index;
}
