export class Cell {
  constructor() {
    this.icon = "-";
    this.struct = false;
  }

  isEmpty() {
    return this.icon == "-";
  }
  changeIcon(icon) {
    this.icon = icon;
  }

  showIcon(revealMe) {
    return this.isHit() || revealMe;
  }

  strike() {
    this.struct = true;
  }
  isHit() {
    return this.struct;
  }

  printCell(revealIt) {
    return this.isEmpty() && !this.isHit()
      ? "-"
      : this.isEmpty()
      ? "❗"
      : this.showIcon(revealIt)
      ? this.icon
      : "-";
  }
}

export class Board {
  constructor(size) {
    this.size = size;
    this.contents = Array.from({ length: size }, () => new Array(size));
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        this.contents[y][x] = new Cell();
      }
    }

    this.hits = 0;
    this.neededHits = 0;
  }

  canPlace(myShip) {
    if (
      myShip.x + (myShip.direction == 0 ? myShip.size - 1 : 0) >
        this.size - 1 ||
      myShip.y + (myShip.direction == 1 ? myShip.size - 1 : 0) > this.size - 1
    ) {
      return false;
    }
    for (let i = 0; i < myShip.size; i++) {
      if (
        !this.contents[myShip.y + i * (myShip.direction == 1 ? 1 : 0)][
          myShip.x + i * (myShip.direction == 0 ? 1 : 0)
        ].isEmpty()
      ) {
        return false;
      }
    }
    return true;
  }

  place(myShip) {
    for (let i = 0; i < myShip.size; i++) {
      this.contents[myShip.y + i * (myShip.direction == 1 ? 1 : 0)][
        myShip.x + i * (myShip.direction == 0 ? 1 : 0)
      ].changeIcon(myShip.icon);
    }
    this.neededHits = this.neededHits + myShip.size;
  }

  showRow(row, reveala) {
    let temp = [];
    for (let i = 0; i < this.size; i++) {
      temp.push(this.contents[row][i].printCell(reveala));
    }
    return temp;
  }

  printBoard(revealZ) {
    let temp = {};
    for (let i = 0; i < this.size; i++) {
      temp[String.fromCharCode(65 + i)] = this.showRow(i, revealZ);
    }
    return temp;
  }

  isValidGuess(x, y) {
    if (x == 45 && y == 45) {
      return false;
    } else if (x < 0 || x > this.size - 1 || y < 0 || y > this.size) {
      console.log("Sorry but that is not a valid input");
      return false;
    } else if (this.contents[y][x].isHit()) {
      console.log("You already picked there");
      return false;
    } else {
      return true;
    }
  }
  guess(x, y) {
    this.contents[y][x].strike();
    if (!this.contents[y][x].isEmpty()) {
      this.hits++;
    }
  }

  gameWon() {
    let revealMe = this.hits == this.neededHits;
    {
      return revealMe;
    }
  }
}
