"use strict";
// 1 ==> Typescripts Objects Types ?
// (i) ==>
var user = { name: "Ganesh", age: 21 };
console.log(user);
console.log(user.name);
console.log(user.age);
// (ii) ==> Object Type With Functions
var person = {
    name: "Ganesh",
    user: () => {
        return "Hello";
    }
};
console.log(person.user());
console.log(person.name);
// (iii) ==> Optional Properties ?
var a = {
    name: "Ganesh",
};
console.log(a.name);
console.log(a.age);
// (iv) ==> ReadOnly Properties ? // Cannot Change in Any Array methods
var car = {
    brand: "Toyata",
    price: 500000
};
console.log(car);
console.log(car.brand);
console.log(car.price);
// (v) ==> Nested Object Types ?
var emp = {
    name: "Ganesh",
    address: {
        city: "Banda",
        pin: 210120,
    }
};
console.log(emp.address.city);
console.log(emp.address.pin);
var u1 = { name: "Ganesh", age: 21 };
var u2 = { name: "Mahesh", age: 20 };
var u3 = { name: "Ayush", age: 19 };
console.log(u1.name, u2.name, u3.name);
console.log(u1.age, u2.age, u3.age);
;
var item = { name: "Ganesh", price: 500000 };
console.log(item);
;
var dog = {
    name: "DOG", sound() {
        return "Bark";
    }
};
console.log(dog.name);
console.log(dog.sound());
// (ix) ==> Index Signature (Dynamic Keys) ?
var scores = { math: 90, english: 95, hindi: 99 };
console.log(scores.math);
console.log(scores.english);
console.log(scores.hindi);
var obj = { name: "Ganesh", age: 21 };
console.log(obj);
// (xi) ==> Union Types (|) ?
var data;
data = { name: "Ganesh" };
console.log(data);
data = { age: 21 };
console.log(data);
// (xii) ==> Literals Types In Objects ?
var obj1 = { status: "Success" };
console.log(obj1);
console.log(obj1.status);
// (xiii) ==> Objects With Array ?
var item1 = { name: "Ganesh", members: ["A", "B", "C"] };
console.log(item1.name);
console.log(item1.members[0]);
console.log(item1.members[1]);
console.log(item1.members[2]);
var res = { data: "Hello", success: true };
console.log(res.data);
console.log(res.success);
var User2 = { name: "Ganesh Tiwari", age: 21 };
console.log(User2);
var p1 = { name: "Ganesh" };
var p2 = { name: "Mahesh", age: 21 };
var p3 = { name: "Ayush" };
var p4 = { name: "Anshika" };
console.log(p1, p2, p3, p4);
