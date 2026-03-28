// 1 ==> TypeScripts Functions ?

// (i) ==> Basic Functions in TypeScripts ?

function greet() {
    return "Hello Ganesh";
}
console.log(greet());


// (ii) ==> Functions With Parameter in TypeScripts ?

function add(a: number, b: number) {
    return a + b;
}
console.log(add(5, 5));


// (iii) ==> Functions With Return Type in TypeScripts ?

function multy(a: number, b: number) {
    return a * b;
}
console.log(multy(5, 5));


// (iv) ==> Void Functions in TypeScripts ?

function printMsg(msg: string): void {
    console.log(msg);
}
console.log(printMsg("Hello Ganesh"));


// (v) ==> Optionals Parameter in TypeScripts ?

function user(name: string, age?: number) {
    return `${name} is a ${age} years old`;
}
console.log(user("Ganesh Tiwari", 21));
console.log(user("Mahesh", 20));


// (vi) ==> Default Parameter in TypeScripts ?

function user1(name: string = "Ganesh") {
    return `Hello ${name}`;
}
console.log(user1());


// (vi) ==> Arrow Functions in TypeScripts ?

function sub=(p: number, q: number): number => {
    return p - q;
}
console.log(sub(10, 5));


// (vii) ==> function Type Alias ?

type addFn = (a: number, b: number) => number;
var sum: addFn = (x, y) => x * y;
console.log(sum(2, 3));


// (viii) ==> Union With Function Type Alias ?

function combine(a: number | string, b: number | string) {
    if (typeof a === "string" || typeof b === "string") {
        return a.toString() + b.toString();
    }
    return a + b;
}
console.log(combine(2, 3));
console.log(combine("Hello ", "TS"));


// (ix) ==> Function overloading ?

function display(value: string): string;
function display(value: number): number;
function display(value: any): any {
    return value;
}
console.log(display("Hello Ganesh"));
console.log(display(100));


// (x) ==> Rest Operators ?

function total(...n: number[]): number {
    return n.reduce((acc, num) => acc + num, 0);
}
console.log(total(1, 2, 3, 4, 5));


// (xi) ==> CallBack Functions ?

function processUser(name: string, Callback: (msg: string) => void) {
    Callback(`Hello ${name}`);
}
processUser("Ganesh", (msg) => console.log(msg));


// (xii) ==> Functions With objects ?

function createUser(user: { name: string, age: number }) {
    return user;
}
console.log({ name: "Ganesh Tiwari", age: 21 });


// (xiii) ==> Generic Functions (Advanced) ?

function identity<T>(value: T): T {
    return value;
}
console.log(identity<string>("Hello Ganesh"));
console.log(identity<number>(123));


// (xiv) ==> Async Functions (Advanced) ?

async function fetchData(): Promise<string> {
    return "Data Recieved";
}
fetchData().then(res => console.log(res));


// (xv) ==> Functions Returning Functions (Advanced) ?

function outer(a: number) {
    return function inner(b: number) {
        return a + b;
    }
}
var res = outer(5);
console.log(res(5));


// (xvi) ==> Real world Example ?

type User3 = { name: string };
function getUser(user: User3 | null) {
    if (!user) {
        return "No User Found";
    }
    return `User : ${user.name}`;
}
console.log(getUser(null));
console.log(getUser({ name: "Ganesh" }));