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
//         this.balance += amount;
//         this.history.unshift(`Balance: ${this.balance}, amount: ${amount}, type: deposite`);

//     }
//     withDraw(amount:number):void {
//         if (this.balance < amount) {
//             console.log(`Khong du tien`);
//             return;
//         }
//         this.balance -= amount;
//         this.history.unshift(`Balance: ${this.balance}, amount: ${amount}, type: withdraw`);

//     }
//     showHistory(history:string[]){
//         history.forEach(e => {
//             console.log(e);
//         });
//     }
// }

// class savingAccount extends Account {
//     interestRate: number;
//     constructor(accountNumber: number, balance: number, status: string, history: string[], interestRate: number) {
//         super(accountNumber, balance, status, history);
//         this.interestRate = interestRate;
//     }
//     withDraw(amount: number): void {
//         super.withDraw(amount);
//     }
// }