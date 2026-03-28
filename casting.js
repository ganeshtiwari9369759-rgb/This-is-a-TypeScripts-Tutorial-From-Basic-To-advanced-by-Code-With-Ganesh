"use strict";
// 1 ==> TypeScripts Basic type casting ?
// (i) ==> Basic Type casting (Angular bracket syntax) ?
var value = "Hello Ganesh";
var strLength = value.length;
console.log(strLength);
// (ii) ==> Basic Type casting (as syntax) ?
var value = "Hello";
var strLength = value.length;
console.log(strLength);
// (iii) ==> Basic Type casting With DOM Elements ?
// var input=document.getElementById("user")as HTMLInputElement;
// input.value="Hello"
// (iv) ==> Casting With union Types ?
var value1 = "Hello";
var l = value1.length;
console.log(l);
// (v) ==> Type Casting Vs Type Conversion ?
var a = "123";
var b = a;
var c = Number(a);
console.log(typeof b);
console.log(typeof c);
// (vi) ==> Double casting ?
var value = "Hello";
var n = value;
console.log(n);
// (vii) ==> Casting in functions  ?
function getLength(value) {
    return value.length;
}
console.log(getLength("Hello Ganesh"));
// (viii) ==> safe alternative (Type Narrowing) ?
function getLength(value) {
    if (typeof value === 'string') {
        return value.length;
    }
    return value.toString().length;
}
console.log(getLength(1234));
var data = { name: "Ganesh Tiwari", age: 21 };
console.log(data);
var json = '{ "name" : "Ganesh Tiwari", "age": 21 }';
var user1 = JSON.parse(json);
console.log(user1.age);
// (xi) ==> Const Assertion (Advanced trick) ?
var arr = [1, 2, 3];
console.log(arr);
// (xii) ==> Non-null Assertion (!) ?
// var input = document.getElementById("id")!;
// console.log(input);
