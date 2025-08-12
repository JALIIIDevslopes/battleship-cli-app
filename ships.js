export class Ship {
  constructor(size, icon, x, y, direction) {
    this.size = size;
    this.icon = icon;
    this.direction = direction;
    this.x = x;
    this.y = y;
  }

  changeLocation(newX, newY) {
    this.x = newX;
    this.y = newY;
  }
  changeDirection(newDirection) {
    this.direction = newDirection;
  }
}

export class BigShip extends Ship {
  constructor(x, y, direction) {
    super(3, "🔵", x, y, direction);
  }
}

export class SmallShip extends Ship {
  constructor(x, y, direction) {
    super(2, "🟠", x, y, direction);
  }
}
