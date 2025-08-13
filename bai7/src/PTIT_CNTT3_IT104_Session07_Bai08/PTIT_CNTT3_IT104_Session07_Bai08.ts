// class Account{
//     accountNumber: number;
//     protected balance: number;
//     protected history:string[];
//     protected status: string;
//     constructor(accountNumber: number, balance: number, status: string, history:  string []) {
//         this.accountNumber = accountNumber;
//         this.balance = balance;
//         this.status = status;
//         this.history = history;
//     }
//     deposit(amount: number): void {
//                 this.balance += amount;
//         this.history.unshift(`Balance: ${this.balance}, amount: ${amount}, type: deposite`);

//     }
//     withDraw(amount:number):void {
//         if (this.balance < amount) {
//             console.log(`Khong du tien`);
//             return;
//         }
//                 this.balance -= amount;
//         this.history.unshift(`Balance: ${this.balance}, amount: ${amount}, type: withdraw`);

//     }
//     showHistory(history:string[]){
//         history.forEach(e => {
//             console.log(e);
//         });
//     }
// }

// class CheckingAccount extends Account{
//     overdraftLimit:number;
//     constructor(accountNumber: number, balance: number, status: string, history: string[], overdraftLimit: number) {
//         super(accountNumber, balance, status, history);
//         this.overdraftLimit = overdraftLimit;
//     }
//     withDraw(amount: number): void {
//         if (this.balance< amount) {
//             this.overdraftLimit = amount - this.balance;
//             if( this.overdraftLimit >= 1000000) {
//                 console.log("Vượt quá hạn mức no");
//             }else{
//                 console.log(`Khong du tien, tien se no cho ban no`);
//             }
//         }
//         this.balance -= amount;
//         this.history.unshift(`Balance: ${this.balance}, amount: ${amount},overdraftLimit: ${this.overdraftLimit} type: withdraw`);
//     }
// }