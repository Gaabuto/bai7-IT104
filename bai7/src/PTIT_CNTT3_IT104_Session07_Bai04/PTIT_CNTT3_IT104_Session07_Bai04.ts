// abstract class Person{
//     name: string;
//     displayInfo(): void {
//         console.log(`Name: ${this.name}`);
//     }
// }

// class Student extends Person {
//      studentId: number;

//     constructor(name: string, studentId: number) {
//         super();
//         this.name = name;
//         this.studentId = studentId;
//     }

//     displayInfo(): void {
//         super.displayInfo();
//         console.log(`Student ID: ${this.studentId}`);
//     }
// }

// class Teacher extends Person {
//     subject: string;

//     constructor(name: string, subject: string) {
//         super();
//         this.name = name;
//         this.subject = subject;
//     }

//     displayInfo(): void {
//         super.displayInfo();
//         console.log(`Subject: ${this.subject}`);
//     }
// }

// let student = new Student("Alice", 12);
// let teacher = new Teacher("Mr. Smith", "Mathematics");

// student.displayInfo();
// teacher.displayInfo();