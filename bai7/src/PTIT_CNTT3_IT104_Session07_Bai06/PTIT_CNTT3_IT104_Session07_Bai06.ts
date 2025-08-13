// class Account {
//     id: number;
//     username: string;
//     private password: string;
//     isLogin: boolean;
//     role: string;

//     constructor(id: number, username: string, password: string, role: string) {
//         this.id = id;
//         this.username = username;
//         this.password = password;
//         this.role = role;
//         this.isLogin = false;
//     }

//     getPassword(): string {
//         return this.password;
//     }

//     setPassword(password: string): void {
//         this.password = password;
//     }

//     login(inputPassword: string): any {
//         if (inputPassword === this.password) {
//             this.isLogin = true;
//             return true;
//         } else {
//             console.log("Login failed");
//         }
//         return false;
//     }

//     logOut(): void {
//         this.isLogin = false;
//     }
// }

// class userAcc extends Account {
//     status: string;

//     constructor(id: number, username: string, password: string, status: string) {
//         super(id, username, password, "user");
//         this.status = status;
//     }

//     login(inputPassword: string): void {
//         if (this.status !== "active") {
//             console.log("Tài khoản đã bị khóa");
//             return;
//         }

//         if (super.login(inputPassword)) {
//             console.log("Login successful");
//         } else {
//             console.log("Login failed");
//         }
//     }
// }

// class adminAcc extends Account {
//     constructor(id: number, username: string, password: string) {
//         super(id, username, password, "admin");
//     }

//     bannedUser(id: number): void {
//         for (const user of users) {
//             if (user.id === id) {
//                 user.status = "banned";
//                 console.log(`User with ID ${id} has been banned.`);
//                 return;
//             }
//         }
//         console.log(`User with ID ${id} not found.`);
//     }
// }


// let users: userAcc[] = [
//     new userAcc(1, "alice", "123", "active"),
//     new userAcc(2, "bob", "456", "active")
// ];

// let admin = new adminAcc(99, "superadmin", "admin123");

// admin.bannedUser(2);
// users[1].login("456");