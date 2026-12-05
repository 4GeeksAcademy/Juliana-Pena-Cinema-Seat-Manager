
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
