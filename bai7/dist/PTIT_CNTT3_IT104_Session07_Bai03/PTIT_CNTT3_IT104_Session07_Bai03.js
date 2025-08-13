class Animal {
    printName() {
        console.log(`Animal Name: ${this.name}`);
    }
}
class Dog extends Animal {
    constructor(name) {
        super();
        this.name = name;
    }
    makeNoise() {
        console.log("Woof Woof");
    }
}
class Cat extends Animal {
    constructor(name) {
        super();
        this.name = name;
    }
    makeNoise() {
        console.log("Meow Meow");
    }
}
let dog = new Dog("Buddy");
dog.printName();
dog.makeNoise();
let cat = new Cat("Whiskers");
cat.printName();
cat.makeNoise();
