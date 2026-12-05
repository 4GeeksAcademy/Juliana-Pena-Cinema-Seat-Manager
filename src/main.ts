
const ROWS = 8;
const COLUMNS = 10;

// 1. Initialize the cinema seating matrix
function initializeSeats(): number[][] {
    const seats: number[][] = [];

    for (let row = 0; row < ROWS; row++) {
        const currentRow: number[] = [];

        for (let column = 0; column < COLUMNS; column++) {
            currentRow.push(0);
        }

        seats.push(currentRow);
    }

    return seats;
}

// 2. Display the seating arrangement
function displaySeats(seats: number[][]): void {
    console.log("\nCINEMA SEATING MAP");
    console.log("   " + Array.from({ length: COLUMNS }, (_, i) => i).join("  "));

    for (let row = 0; row < ROWS; row++) {
        const seatRow = seats[row].map(seat => seat === 1 ? "X" : "L");
        console.log(row + "  " + seatRow.join("  "));
    }
}

// 3. Reserve a seat
function reserveSeat(
    seats: number[][],
    row: number,
    column: number
): boolean {
    if (
        row < 0 ||
        row >= ROWS ||
        column < 0 ||
        column >= COLUMNS
    ) {
        console.log("Invalid seat coordinates.");
        return false;
    }

    if (seats[row][column] === 1) {
        console.log("Sorry, this seat is already occupied.");
        return false;
    }

    seats[row][column] = 1;

    console.log(`Seat reserved successfully: Row ${row}, Seat ${column}`);
    return true;
}

// 4. Count the available seats
function countAvailableSeats(seats: number[][]): number {
    let availableSeats = 0;

    for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS; column++) {
            if (seats[row][column] === 0) {
                availableSeats++;
            }
        }
    }

    return availableSeats;
}
// 5. Count the occupied seats
function countOccupiedSeats(seats: number[][]): number {
    let occupiedSeats = 0;

    for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS; column++) {
            if (seats[row][column] === 1) {
                occupiedSeats++;
            }
        }
    }

    return occupiedSeats;
}

// 6. Find the first pair of adjacent available seats
function findAdjacentSeats(seats: number[][]): number[] | null {
    for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS - 1; column++) {
            if (
                seats[row][column] === 0 &&
                seats[row][column + 1] === 0
            ) {
                return [row, column, row, column + 1];
            }
        }
    }

    console.log("No adjacent available seats found.");
    return null;
}

// 7. Initialize the cinema
const seatingMatrix = initializeSeats();

// 8. Test seat reservations
reserveSeat(seatingMatrix, 2, 4);
reserveSeat(seatingMatrix, 2, 4);
reserveSeat(seatingMatrix, 10, 3);

// 9. Display available seats
console.log("\nAvailable seats:", countAvailableSeats(seatingMatrix));

// 10. Display occupied seats
console.log("Occupied seats:", countOccupiedSeats(seatingMatrix));

// 11. Find two adjacent available seats
const adjacentSeats = findAdjacentSeats(seatingMatrix);

if (adjacentSeats !== null) {
    console.log("Adjacent available seats found:", adjacentSeats);
}
// 12. Display the final seating arrangement
displaySeats(seatingMatrix);

 
// 13. TEST SCENARIOS

// Scenario 1: Empty cinema
console.log("\n--- SCENARIO 1: EMPTY CINEMA ---");

const emptyCinema = initializeSeats();

console.log("Available seats:", countAvailableSeats(emptyCinema));
console.log("Occupied seats:", countOccupiedSeats(emptyCinema));

const emptyCinemaPair = findAdjacentSeats(emptyCinema);

if (emptyCinemaPair !== null) {
    console.log("Adjacent seats:", emptyCinemaPair);
}

// Scenario 2: Partially occupied cinema
console.log("\n--- SCENARIO 2: PARTIALLY OCCUPIED CINEMA ---");

const partialCinema = initializeSeats();

reserveSeat(partialCinema, 0, 0);
reserveSeat(partialCinema, 2, 4);
reserveSeat(partialCinema, 5, 7);

console.log("Available seats:", countAvailableSeats(partialCinema));
console.log("Occupied seats:", countOccupiedSeats(partialCinema));

const partialCinemaPair = findAdjacentSeats(partialCinema);

if (partialCinemaPair !== null) {
    console.log("Adjacent seats:", partialCinemaPair);
}

// Scenario 3: Almost full cinema
console.log("\n--- SCENARIO 3: ALMOST FULL CINEMA ---");

const almostFullCinema = initializeSeats();

for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
        almostFullCinema[row][column] = 1;
    }
}

// Leave two non-adjacent seats available
almostFullCinema[0][0] = 0;
almostFullCinema[0][2] = 0;

console.log("Available seats:", countAvailableSeats(almostFullCinema));
console.log("Occupied seats:", countOccupiedSeats(almostFullCinema));

const almostFullPair = findAdjacentSeats(almostFullCinema);

if (almostFullPair !== null) {
    console.log("Adjacent seats:", almostFullPair);
}

// Scenario 4: Completely full cinema
console.log("\n--- SCENARIO 4: COMPLETELY FULL CINEMA ---");

const fullCinema = initializeSeats();

for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
        fullCinema[row][column] = 1;
    }
}

console.log("Available seats:", countAvailableSeats(fullCinema));
console.log("Occupied seats:", countOccupiedSeats(fullCinema));

const fullCinemaPair = findAdjacentSeats(fullCinema);

if (fullCinemaPair !== null) {
    console.log("Adjacent seats:", fullCinemaPair);
}
