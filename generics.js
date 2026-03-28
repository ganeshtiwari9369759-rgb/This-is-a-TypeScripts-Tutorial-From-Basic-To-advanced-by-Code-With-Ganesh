"use strict";
// 1 ==> TypeScripts Generics Types in Ts ?
// (i) ==> Problem Without Generics in Ts ?
function identity(value) {
    return value;
}
console.log(identity(10));
console.log(identity("Hello"));
// (ii) ==> Basic Generics in Ts ?
function ganesh(value) {
    return value;
}
console.log(ganesh(10));
console.log(ganesh("Hello"));
// (iii) ==> Type Inference Generics in Ts ?
function mahesh(value) {
    return value;
}
console.log(mahesh(10));
console.log(mahesh("Hello"));
// (iv) ==> Array Generics in Ts ?
function getFirst(arr) {
    return arr[0];
}
console.log(getFirst([1, 2, 3]));
console.log(getFirst(["A", "B", "C"]));
// (v) ==> Multiples Generics types in Ts ?
function pair(key, value) {
    return [key, value];
}
console.log(pair("age", 21));
;
var res = { data: "Hello", success: true };
console.log(res.data);
console.log(res.success);
// (vii) ==>  Generics With Classes types in Ts ?
class Box {
    content;
    constructor(value) {
        this.content = value;
    }
    ;
    getContent() { return this.content; }
}
var box1 = new Box(50);
console.log(box1.getContent());
// (viii) ==> Generics Constraints (Extends) ?
function getLength(item) {
    return item.length;
}
console.log(getLength("Hello"));
console.log(getLength([1, 2, 3]));
// (ix) ==> KeyOF With Generics (Advanced) ?
function getProperty(obj, key) {
    return obj[key];
}
var user = { name: "Ganesh", age: 21 };
console.log(getProperty(user, "name"));
// (x) ==> Default Generics Types (Advanced) ?
function createArray(value) {
    return [value];
}
console.log(createArray("Hello"));
console.log(createArray(10));
;
var user = { name: "Ganesh" };
console.log(user);
// (xii) ==> ReadOnly Generics types ?
var arr = [1, 2, 3];
console.log(arr);
// (xiii) ==> fetch data Generics types ?
function fetchData(data) {
    return Promise.resolve(data);
}
fetchData("Hello").then(res => console.log(res));
// (xiv) ==> Advanced :  Generics Repository Pattern ?
class Repository {
    items = [];
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
var repo = new Repository();
repo.add("A");
repo.add("B");
console.log(repo.getAll());
