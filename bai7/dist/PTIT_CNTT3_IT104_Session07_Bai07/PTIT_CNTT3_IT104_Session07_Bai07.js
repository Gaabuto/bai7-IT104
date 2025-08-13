class Account {
    constructor() {
        this.history = [];
    }
    deposit(amount) {
        this.balance += amount;
    }
}
console.log(new Date().getHours());
