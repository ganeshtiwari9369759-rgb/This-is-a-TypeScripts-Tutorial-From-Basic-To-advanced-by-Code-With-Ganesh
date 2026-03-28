// 1 ==> TypeScripts Basic type casting ?

// (i) ==> Basic Type casting (Angular bracket syntax) ?

var value: unknown = "Hello Ganesh";
var strLength: number = (<string>value).length;
console.log(strLength);


// (ii) ==> Basic Type casting (as syntax) ?

var value: unknown = "Hello";
var strLength: number = (value as string).length;
console.log(strLength);


// (iii) ==> Basic Type casting With DOM Elements ?

// var input=document.getElementById("user")as HTMLInputElement;
// input.value="Hello"


// (iv) ==> Casting With union Types ?

var value1: string | number = "Hello";
var l = (value1 as string).length;
console.log(l);


// (v) ==> Type Casting Vs Type Conversion ?

var a = "123";
var b = a as unknown as number;
var c = Number(a);
console.log(typeof b);
console.log(typeof c)


// (vi) ==> Double casting ?

var value: unknown = "Hello";
var n = value as unknown as number;
console.log(n);


// (vii) ==> Casting in functions  ?

function getLength(value: string | number) {
    return (value as string).length;
}
console.log(getLength("Hello Ganesh"));


// (viii) ==> safe alternative (Type Narrowing) ?

function getLength(value: string | number) {
    if (typeof value === 'string') {
        return value.length;
    }
    return value.toString().length;
}
console.log(getLength(1234));


// (ix) ==> Casting with Interface ?

interface User { name: string, age: number }
var data = { name: "Ganesh Tiwari", age: 21 };
console.log(data);


// (x) ==> Casting JSON Data (Real World Example) ?

interface User { name: string, age: number }
var json = '{ "name" : "Ganesh Tiwari", "age": 21 }';
var user1 = JSON.parse(json) as User;
console.log(user1.age);


// (xi) ==> Const Assertion (Advanced trick) ?

var arr = [1, 2, 3] as const;
console.log(arr);


// (xii) ==> Non-null Assertion (!) ?

// var input = document.getElementById("id")!;
// console.log(input);