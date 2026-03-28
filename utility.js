"use strict";
// 1 ==> TypeScripts Utility Types in ts ?
;
var user = { name: "Ganesh", age: 21 };
console.log(user);
;
var user1 = { name: "Ganesh", age: 21 };
console.log(user1);
;
var user2 = { name: "Ganesh" };
console.log(user2);
;
var user3 = { name: "Ganesh", email: "ganesh@gmail.com" };
console.log(user3);
;
var user4 = { name: "Ganesh", email: "ganesh@gmail.com" };
console.log(user4);
var role = {
    admin: "All Access",
    user: "Limited Access"
};
console.log(role);
var value = "Hello";
console.log(value);
var value1 = 100;
console.log(value1);
var value2 = "Hello";
console.log(value2);
// (x) ==> ReturnType <T,U> (Get Function return Types) ?
function getUser() {
    return { name: "Ganesh", age: 21 };
}
var value3 = { name: "Ganesh", age: 21 };
console.log(value3);
// (xi) ==> Parameters <T,U> (Get Function Parameters) ?
function add(a, b) {
    return a + b;
}
var value4 = [2, 3];
console.log(value4);
// (xii) ==> ConstructorParameters <T> ?
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
var p = ["Ganesh", 21];
console.log(p);
var value5 = "Hello";
console.log(value5);
;
var user = { name: "Ganes0h" };
console.log(user);
