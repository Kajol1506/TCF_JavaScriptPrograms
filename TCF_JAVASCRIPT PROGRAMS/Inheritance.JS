class Animal {
    eat() {
        console.log("This animal eats food");
    }
}

class Dog extends Animal {
    bark() {
        console.log("Dog barks");
    }
}

const d = new Dog();
d.eat();  // inherited
d.bark(); // own method
