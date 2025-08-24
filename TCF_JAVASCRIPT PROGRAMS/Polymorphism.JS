class Shape {
    area() {
        console.log("Area not defined");
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        console.log("Circle Area: " + (Math.PI * this.radius * this.radius));
    }
}

class Square extends Shape {
    constructor(side) {
        super();
        this.side = side;
    }
    area() {
        console.log("Square Area: " + (this.side * this.side));
    }
}

const c = new Circle(5);
const s = new Square(4);

c.area(); // Circle Area: 78.53981633974483
s.area(); // Square Area: 16
