// 1 ==> TypeScripts Union Types ?
// (i) ==> Basic union Types ?
var value;
value = "Ganesh";
console.log(value);
value = 100;
console.log(value);
// (ii) ==>  union Types With Functions ?
function printId(id) {
    console.log("Id : ", id);
}
printId(100);
printId("Ganesh");
// (iii) ==>  union Types With Norrowing ?
function printLength(value) {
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
var arr = [1, "Two", 3, "Four"];
console.log(arr);
var currentStatus = "success";
console.log(currentStatus);
var currentStatus = "error";
console.log(currentStatus);
var currentStatus = "loading";
console.log(currentStatus);
// (vi) ==>  union Types With Objects "in" Operators ?
function makeSound(animal) {
    if ("bark" in animal) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
makeSound({ bark: () => console.log("This is a Dog") });
makeSound({ meow: () => console.log("This is a Cat") });
function handleResponse(res) {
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
function combine(a, b) {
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
var user = null;
user = "Ganesh";
console.log(user);
var obj = { id: 1, a: 10 };
console.log(obj);
function render(state) {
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
export { };
