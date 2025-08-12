let reveal = false;
let guessX = 45;
let guessY = 45;
let guess = [];
const myregEx = /^([A-Z])([0,1,2,3,4,5,6])$/;
import readlineSync from "readline-sync";
import { Ship, BigShip, SmallShip } from "./ships.js";
import { Cell, Board } from "./board.js";
let bsize = NaN;
let firstPrompt = "";
let secondPrompt = "";
// Intro
console.clear();
console.log("Welcome to Battleship");
//  Game Size
while (
  (typeof bsize != "number" && firstPrompt.trim().length == 0) ||
  Number.isNaN(bsize)
) {
  firstPrompt = readlineSync.question(`Please enter the size 4-6: `);
  bsize = Number(firstPrompt);

  if (
    typeof bsize != "number" ||
    firstPrompt.trim().length == 0 ||
    Number.isNaN(bsize) ||
    bsize < 4 ||
    bsize > 6
  ) {
    console.log("This is not a valid size");
    firstPrompt = "";
    bsize = NaN;
  }
}

// Create Board

const gameBoard = new Board(bsize);
// place ships
console.log("Placing Ships");
console.log(reveal);
// Large Ships
for (let i = 0; i < 1 + (bsize == 6 ? 1 : 0); i++) {
  let bShip = new BigShip(
    Math.floor(Math.random() * bsize),
    Math.floor(Math.random() * bsize),
    Math.floor(Math.random() * 2)
  );

  while (!gameBoard.canPlace(bShip)) {
    bShip.changeLocation(
      Math.floor(Math.random() * bsize),
      Math.floor(Math.random() * bsize)
    );
    bShip.changeDirection(Math.floor(Math.random() * 2));
  }
  gameBoard.place(bShip);
  console.log(`Placing Big Ship#${i + 1}`);
}
// Small Ships
for (let i = 0; i < 1 + (bsize > 4 ? 1 : 0); i++) {
  let sShip = new SmallShip(
    Math.floor(Math.random() * bsize),
    Math.floor(Math.random() * bsize),
    Math.floor(Math.random() * 2)
  );

  while (!gameBoard.canPlace(sShip)) {
    sShip.changeLocation(
      Math.floor(Math.random() * bsize),
      Math.floor(Math.random() * bsize)
    );
    sShip.changeDirection(Math.floor(Math.random() * 2));
  }
  gameBoard.place(sShip);
  console.log(`Placing Small Ship#${i + 1}`);
}

while (!reveal) {
  console.clear();
  console.table(gameBoard.printBoard(reveal));
  let guessX = 45;
  let guessY = 45;
  while (
    !gameBoard.isValidGuess(guessX, guessY) &&
    secondPrompt.trim().length == 0
  ) {
    secondPrompt = readlineSync.question(`Make a guess eg.. A1, B2, etc... `);

    if (myregEx.test(secondPrompt)) {
      guess = secondPrompt.split("");
      guessY = guess[0].charCodeAt(0) - 65;
      guessX = Number(guess[1]);
    } else {
      guessX = 43;
      guessY = 43;
    }
    if (!gameBoard.isValidGuess(guessX, guessY)) {
      guessX = 45;
      guessY = 45;
      secondPrompt = "";
    }
  }
  gameBoard.guess(guessX, guessY);
  reveal = gameBoard.gameWon();
  guessX = 45;
  guessY = 45;
  secondPrompt = "";
}
console.clear();
console.table(gameBoard.printBoard(reveal));
console.log(`
========
__   _______ _   _   _    _ _____ _   _
\\ \\ / /  _  | | | | | |  | |_   _| \\ | |
 \\ V /| | | | | | | | |  | | | | |  \\| |
  \\ / | | | | | | | | |/\\| | | | | . ' |
  | | \\ \\_/ / |_| | \\  /\\  /_| |_| |\\  |
  \\_/  \\___/ \\___/   \\/  \\/ \\___/\\_| \\_/
========
`);
