// 1==> TypeScripts Alias And Interface ?

// (i) ==> Basic Type Alias

type User = { name: string, age: number };
var user: User = { name: "Ganesh", age: 21 };
console.log(user);

// (ii) ==> Basic Interface

interface User1 { name: string, age: number };
var user1: User1 = { name: "Ganesh", age: 21 };
console.log(user1);


// (iii) ==> Union Types (Only Type Alias)

type Status = "success" | "error" | "loading";
var currentStatus: Status = "success";
console.log(currentStatus);
var currentStatus: Status = "error";
console.log(currentStatus);
var currentStatus: Status = "loading";
console.log(currentStatus);


// (iv) ==> Functions Types (Type Alias)

type Add = (a: number, b: number) => number;
var sum: Add = (x, y) => x + y;
console.log("The Summetion Is : ", sum(5, 5));


// (v) ==> Extending Interface

interface Person { name: string };
interface Emp extends Person { salary: number };
var company: Emp = { name: "Ganesh", salary: 500000 };
console.log(company);


// (vi) ==> Extending Type Alias

type P{ name: string };
type E = P & { salary: number };
var emp: E = { name: "Ganesh", salary: 500000 };
console.log(emp);


// (vii) ==> Interface Merging

interface User2 { name: string };
interface User2 { age: 21 };
var user2: User2 = { name: "Ganesh", age: 21 };
console.log(user2);


// (viii) ==> Advanced Intersection Types (Type Alias) ?

type A = { a: number };
type B = { b: string };
type C = A & B;
var obj: C = { a: 10, b: "Hello" };
console.log(obj);


// (ix) ==> Optional And readonly (Both) ?

interface User3 { name: string, age?: number, readonly id: number };
var user3: User3 = { name: "Ganesh", id: 2 };
console.log(user3);


// (x) ==> Index signature ?

interface Dictionary { [key: string]: string };
var data: Dictionary = { city: "Banda", country: "India" };
console.log(data);