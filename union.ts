// 1 ==> TypeScripts Union Types ?

import { message } from "antd";

// (i) ==> Basic union Types ?

var value: string | number;
value = "Ganesh";
console.log(value);
value = 100;
console.log(value);


// (ii) ==>  union Types With Functions ?

function printId(id: number | string) {
    console.log("Id : ", id);
}
printId(100);
printId("Ganesh");


// (iii) ==>  union Types With Norrowing ?

function printLength(value: string | number) {
    if (typeof value === "string") {
        console.log(value.length);
    }
    else {
        console.log("Not A String");
    }
}
printLength("Hello");
printLength(100);


// (iv) ==>  union Types With Arrays ?

var arr: (number | string)[] = [1, "Two", 3, "Four"];
console.log(arr);


// (v) ==>  union Types With Literals ?

type Status = "success" | "error" | "loading";
var currentStatus: Status = "success";
console.log(currentStatus);
var currentStatus: Status = "error";
console.log(currentStatus);
var currentStatus: Status = "loading";
console.log(currentStatus);

// (vi) ==>  union Types With Objects "in" Operators ?

function makeSound(animal: Dog | Cat) {
    if ("bark" in animal) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
makeSound({ bark: () => console.log("This is a Dog") });
makeSound({ meow: () => console.log("This is a Cat") });



// (vii) ==>  Discriminated Unions ?

type Success = { status: "success", data: string };
type Error = { status: "error", message: string };
type Response = Success | Error;
function handleResponse(res: Response) {
    if (res.status === "success") {
        console.log(res.data);
    }
    else {
        console.log(res.message);
    }
}
handleResponse({ status: "success", data: "Data Loaded" });
handleResponse({ status: "error", message: "Something Went Wrong" });


// (viii) ==>   Unions With Functions ?

function combine(a: string | number, b: string | number) {
    if (typeof a === "string" || typeof b === "string") {
        return a.toString() + b.toString();
    }
    else {
        return a + b;
    }
}
console.log(combine(2, 3));
console.log(combine("Hello ", "World"));


// (ix) ==>   Unions With Null able ?

var user: string | null = null;
user = "Ganesh";
console.log(user);


// (x) ==>  Advanced Unions ?

type A = { a: number };
type b = { b: string };
type C = (A | B) & { id: number };
var obj: C = { id: 1, a: 10 };
console.log(obj);



// (xi) ==> Real World Example ?

type L = { status: "Loading" };
type S = { status: "Success", data: string[] };
type E = { status: "Error", message: string };
type ApiState = L | S | E;
function render(state: ApiState) {
    switch (state.status) {
        case "Loading":
            console.log("Loading...");
            break;
        case "Success":
            console.log(state.data);
            break;
        case "Error":
            console.log(state.message);
            break;
    }
}
render({ status: "Loading" });
render({ status: "Success", data: ["A", "B"] });
render({ status: "Error", message: "Ganesh" });