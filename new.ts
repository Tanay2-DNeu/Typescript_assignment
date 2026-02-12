// Q1 Define an interface User with the following properties: 
// id(number), name(string), email(string), age(number optional)

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   age?: number;
// }







// Q2 Create a class UserManager with:
// A private array users: User[] to store user data.
// A method addUser(user: User): void that adds a new user.
// A method removeUser(id: number): void that removes a user by ID.
// A method getUser(id: number): User | undefined that retrieves a user by ID.
// A method getAllUsers(): User[] that returns all users.

// class UserManager {
//   private users: User[] = [];

//   addUser(user: User) {
//     this.users.push(user);
//   }

//   removeUser(id: number) {
//     let allUsers = [...this.users];

//     let filteredUsers = allUsers.filter((user) => user.id != id);

//     this.users = filteredUsers;
//   }

//   getUser(id: number) {
//     let user = this.users.find((u) => u.id == id);
//     return user;
//   }

//   getAllUsers() {
//     return this.users;
//   }
// }






//  Q-3 Use Arrow Functions & Default Parameters ------------->
// Add a method getUser = (name: string = "Guest"): string that returns a greeting message.

// // type GetUserType = (name?: string) => string;

// // const getUser: GetUserType = (name = "Guest") =>
// //   `Hello ${name}! How are you doing today?`;

// // console.log(getUser("Sourav"));
// // console.log(getUser());







// Q4   Use Destructuring & Spread Operator
// Create a function printUserDetails(user: User): void that logs user details using object destructuring.

// function printUserDetails(user: User) {
//   let { id, name, age, email } = user;

//   console.log(`
//     ID: ${id}
//     Name: ${name}
//     Age: ${age}
//     Email: ${email}
//     `);

//   console.log({ ...user });
// }

// const newUser: User = {
//   id: 8126,
//   name: "Tanay",
//   email: "tanay.parihar@tothenew.com",
//   age: 23,
// };

// printUserDetails(firstUser);








