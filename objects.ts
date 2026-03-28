// 1 ==> Typescripts Objects Types ?

// (i) ==>

var user: { name: string, age: number } = { name: "Ganesh", age: 21 };
console.log(user);
console.log(user.name);
console.log(user.age);


// (ii) ==> Object Type With Functions

var person: { name: string, user: () => string } = {
    name: "Ganesh",
    user: () => {
        return "Hello";
    }
};
console.log(person.user());
console.log(person.name);


// (iii) ==> Optional Properties ?

var a: { name: string, age?: number } = {
    name: "Ganesh",
};
console.log(a.name);
console.log(a.age);


// (iv) ==> ReadOnly Properties ? // Cannot Change in Any Array methods

var car: { readonly brand: string, price: number } = {
    brand: "Toyata",
    price: 500000
};
console.log(car)
console.log(car.brand);
console.log(car.price);


// (v) ==> Nested Object Types ?

var emp: {
    name: string,
    address: {
        city: string,
        pin: number,
    }
} = {
    name: "Ganesh",
    address: {
        city: "Banda",
        pin: 210120,
    }
};
console.log(emp.address.city);
console.log(emp.address.pin);


// (vi) ==> Type Alias (Reusable Object Type) ?

type User = { name: string, age: number };
var u1: User = { name: "Ganesh", age: 21 };
var u2: User = { name: "Mahesh", age: 20 };
var u3: User = { name: "Ayush", age: 19 };
console.log(u1.name, u2.name, u3.name);
console.log(u1.age, u2.age, u3.age);


// (vii) ==> Interface (Most Important) ?

interface P { name: string, price: number };
var item: P = { name: "Ganesh", price: 500000 };
console.log(item);


// (viii) ==> Interface With Function ?

interface Animal { name: string, sound(): string };
var dog: Animal = {
    name: "DOG", sound() {
        return "Bark";
    }
};
console.log(dog.name);
console.log(dog.sound());

// (ix) ==> Index Signature (Dynamic Keys) ?

var scores: { [key: string]: number } = { math: 90, english: 95, hindi: 99 };
console.log(scores.math);
console.log(scores.english);
console.log(scores.hindi);


// (x) ==>Intersection Types (&) ?

type A = { name: string };
type B = { age: number };
type C = A & B;
var obj = { name: "Ganesh", age: 21 };
console.log(obj);


// (xi) ==> Union Types (|) ?

var data: { name: string } | { age: number };
data = { name: "Ganesh" };
console.log(data);
data = { age: 21 };
console.log(data);


// (xii) ==> Literals Types In Objects ?

var obj1: { status: "Success" | "Error" } = { status: "Success" };
console.log(obj1);
console.log(obj1.status);



// (xiii) ==> Objects With Array ?

var item1: { name: string, members: string[] } = { name: "Ganesh", members: ["A", "B", "C"] };
console.log(item1.name);
console.log(item1.members[0]);
console.log(item1.members[1]);
console.log(item1.members[2]);


// (xiv) ==> Generic Objects Types ?

type Api<T> = { data: T, success: boolean };
var res: Api<string> = { data: "Hello", success: true };
console.log(res.data);
console.log(res.success);


// (xv) ==> Advanced Mapped Types ?

type User1 = { name: string, age: number };
type ReadonlyUser = { readonly [K in keyof User1]: User1[K]; };
var User2: ReadonlyUser = { name: "Ganesh Tiwari", age: 21 };
console.log(User2);


// (xvi) ==> Advanced Mapped Types ?

type G = { name: string, age: number };
var p1: Partial<G> = { name: "Ganesh" };
var p2: Required<G> = { name: "Mahesh", age: 21 };
var p3: Pick<G, "name"> = { name: "Ayush" };
var p4: Omit<G, "age"> = { name: "Anshika" };
console.log(p1, p2, p3, p4);