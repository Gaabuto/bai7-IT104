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
//         }else{
//             console.log("Login failed");
//         }
//         return false;
//     }
//     logOut(): void {
//         this.isLogin = false;
//     }
// }

// class userAcc extends Account {
//     status:"active"||"banned";
//     constructor(id: number, username: string, password: string, status: string) {
//         super(id, username, password, "user");
//         this.status = status;
//     }
//     login(inputPassword: string): void {
//     if (this.status !== "active") {
//         console.log("Tài khoản đã bị khóa");
//         return;
//     }

//     if (super.login(inputPassword)) {
//         console.log("Login successful");
//     } else {
//         console.log("Login failed");
//     }
// }

// }