export function randomIndex(length = 3, excluded = []) {
    if (!Number.isInteger(length) || length <= 0) {
        throw new RangeError("length must be a positive integer");
    }

    const uniqueExcluded = [...new Set(excluded)];
    if (
        uniqueExcluded.some(
            (index) => !Number.isInteger(index) || index < 0 || index >= length,
        )
    ) {
        throw new RangeError("excluded indices must be valid indices");
    }

    if (uniqueExcluded.length >= length) {
        throw new RangeError("cannot exclude every index");
    }

    let index;
    do {
        index = Math.floor(Math.random() * length);
    } while (uniqueExcluded.includes(index));
    return index;
}
