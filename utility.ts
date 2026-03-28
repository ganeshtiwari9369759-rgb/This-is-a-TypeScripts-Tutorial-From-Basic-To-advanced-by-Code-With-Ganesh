// 1 ==> TypeScripts Utility Types in ts ?

// (i) ==> Partial <T> (All Properties Optional) ?

interface User {
    name: string,
    age: number
};
var user: Partial<User> = { name: "Ganesh", age: 21 };
console.log(user);


// (ii) ==> Required <T> (All Properties Required) ?

interface User1 {
    name?: string,
    age?: number
};
var user1: Required<User1> = { name: "Ganesh", age: 21 };
console.log(user1);


// (iii) ==> ReadOnly <T> (Immutable) ?

interface User2 {
    name: string
};
var user2: Readonly<User2> = { name: "Ganesh" };
console.log(user2);


// (iv) ==> Pick <T,K> (Select Specific Properties) ?

interface User3 {
    name: string,
    age: number,
    email: string
};
var user3: Pick<User3, "name" | "email"> = { name: "Ganesh", email: "ganesh@gmail.com" };
console.log(user3);


// (v) ==> Omit <T,K> (Select Specific Properties) ?

interface User4 {
    name: string,
    age: number,
    email: string
};
var user4: Omit<User4, "age"> = { name: "Ganesh", email: "ganesh@gmail.com" };
console.log(user4);


// (vi) ==> Record <K,T> (Create Object types ) ?

type Roles = "admin" | "user";
var role: Record<Roles, string> = {
    admin: "All Access";
    user: "Limited Access";
}
console.log(role);



// (vii) ==> Exclude <T,U> (Remove Types from Union) ?

type A = string | number | boolean;
type B = Exclude<A, number>;
var value: B = "Hello";
console.log(value);


// (viii) ==> Extract <T,U> (Pick Matching Types) ?

type C = string | number | boolean;
type D = Extract<A, number | string>;
var value1: D = 100;
console.log(value1);


// (ix) ==> NonNullable <T,U> (Remove Null & Undefined) ?

type E = string | number | boolean;
type F = NonNullable<A>;
var value2: F = "Hello";
console.log(value2);


// (x) ==> ReturnType <T,U> (Get Function return Types) ?

function getUser() {
    return { name: "Ganesh", age: 21 };
}
type User5 = ReturnType<typeof getUser>;
var value3: User5 = { name: "Ganesh", age: 21 };
console.log(value3);


// (xi) ==> Parameters <T,U> (Get Function Parameters) ?

function add(a: number, b: number) {
    return a + b;
}
type Params = Parameters<typeof add>;
var value4: Params = [2, 3];
console.log(value4);


// (xii) ==> ConstructorParameters <T> ?

class Person {
    constructor(public name: string, public age: number) { }
}
type Para = ConstructorParameters<typeof Person>;
var p: Para = ["Ganesh", 21];
console.log(p);


// (xiii) ==> InstanceType <T> ?

// class Car { brand: "BMW" };
// type CarType = InstanceType<typeof Car>;
// var t: CarType = new Car();
// console.log(t.brand);


// (xiv) ==> Awaited <T> (Prpomise Resolve Type)?

type X = Promise<string>;
type Y = Awaited<A>;
var value5: Y = "Hello";
console.log(value5);


// (xv) ==> Advanced: Custom Utility Types ?

type MyPartial<T> = { [K in keyof T]?: T[K] };
interface User { name: string, age: number };
var user: MyPartial<User> = { name: "Ganes0h" };
console.log(user);