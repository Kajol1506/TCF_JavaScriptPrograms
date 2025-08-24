class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

const s1 = new Student("Kajol", 19);
const s2 = new Student("Arun", 20);

s1.display(); // Name: Kajol, Age: 19
s2.display(); // Name: Arun, Age: 20
