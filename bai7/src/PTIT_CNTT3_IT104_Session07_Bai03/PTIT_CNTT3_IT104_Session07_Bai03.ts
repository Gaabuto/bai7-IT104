abstract class Animal{
    public name:string;
    abstract makeNoise():void;
    printName():void{
        console.log(`Animal Name: ${this.name}`);
    }
}

class Dog extends Animal{
    constructor(name:string){
        super();
        this.name = name;
    }
    makeNoise():void{
        console.log("Woof Woof");
    }
}
class Cat extends Animal{
    constructor(name:string){
        super();
        this.name = name;
    }
    makeNoise():void{
        console.log("Meow Meow");
    }
}

let dog = new Dog("Buddy");
dog.printName();
dog.makeNoise();

let cat = new Cat("Whiskers");
cat.printName();
cat.makeNoise();