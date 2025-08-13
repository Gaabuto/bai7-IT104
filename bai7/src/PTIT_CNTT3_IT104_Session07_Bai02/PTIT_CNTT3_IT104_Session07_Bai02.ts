// class Vehicle{
//     protected name:string;
//     protected speed:number;
//     protected id:number;
//     constructor(name:string, speed:number, id:number){
//         this.name = name;
//         this.speed = speed;
//         this.id = id;
//     }
//     slowDown():void{
//         this.speed -= 10;
//     }
//     speedUp():void{
//         this.speed += 10;
//     }
//     showSpeed():void{
//         console.log(`Speed: ${this.speed}`);
//     }
// }

// class Bicycle extends Vehicle{
//     private gear:number;
//     constructor(name:string, speed:number, id:number, gear:number){
//         super(name, speed, id);
//         this.gear = gear;
//     }
//     showInfo():void{
//         console.log(`Bicycle Info - Name: ${this.name}, Speed: ${this.speed}, ID: ${this.id}, Gear: ${this.gear}`);
//     }
//     setGear(gear:number):void{
//         this.gear = gear;
//     }
//     getGear():number{
//         return this.gear;
//     }
// }

// let bicycle = new Bicycle("Mountain Bike", 20, 1, 5);
// bicycle.speedUp();
// bicycle.showSpeed();
// bicycle.showInfo();