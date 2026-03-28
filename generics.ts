// 1 ==> TypeScripts Generics Types in Ts ?

// (i) ==> Problem Without Generics in Ts ?

function identity(value: any): any {
    return value;
}
console.log(identity(10));
console.log(identity("Hello"));


// (ii) ==> Basic Generics in Ts ?

function ganesh<T>(value: T): T {
    return value;
}
console.log(ganesh<number>(10));
console.log(ganesh<string>("Hello"));


// (iii) ==> Type Inference Generics in Ts ?

function mahesh<T>(value: T): T {
    return value;
}
console.log(mahesh(10));
console.log(mahesh("Hello"));


// (iv) ==> Array Generics in Ts ?

function getFirst<T>(arr: T[]): T {
    return arr[0];
}
console.log(getFirst<number>([1, 2, 3]));
console.log(getFirst<string>(["A", "B", "C"]));


// (v) ==> Multiples Generics types in Ts ?

function pair<K, V>(key: K, value: V): [K, V] {
    return [key, value];
}
console.log(pair<string, number>("age", 21));


// (vi) ==>  Generics Interface types in Ts ?

interface Api<T> { data: T, success: boolean };
var res: Api<string> = { data: "Hello", success: true };
console.log(res.data);
console.log(res.success);


// (vii) ==>  Generics With Classes types in Ts ?

class Box<T> {
    content: T
    constructor(value: T) {
        this.content = value
    };
    getContent(): T { return this.content }
}
var box1 = new Box<number>(50);
console.log(box1.getContent());


// (viii) ==> Generics Constraints (Extends) ?

function getLength<T extends { length: number }>
    (item: T): number {
    return item.length;
}
console.log(getLength("Hello"));
console.log(getLength([1, 2, 3]));



// (ix) ==> KeyOF With Generics (Advanced) ?

function getProperty<T, K extends keyof T>(obj: T, key: K) {
    return obj[key];
}
var user = { name: "Ganesh", age: 21 };
console.log(getProperty(user, "name"));


// (x) ==> Default Generics Types (Advanced) ?

function createArray<T = string>(value: T): T[] {
    return [value];
}
console.log(createArray("Hello"));
console.log(createArray<number>(10));


// (xi) ==> Generics Utility Types (Partial) ?

interface User { name: string, age: number };
var user: Partial<User> = { name: "Ganesh" };
console.log(user);


// (xii) ==> ReadOnly Generics types ?

var arr: Readonly<number[]> = [1, 2, 3];
console.log(arr);


// (xiii) ==> fetch data Generics types ?

function fetchData<T>(data: T): Promise<T> {
    return Promise.resolve(data);
}
fetchData<string>("Hello").then(res => console.log(res));


// (xiv) ==> Advanced :  Generics Repository Pattern ?

class Repository<T> {
    private items: T[] = [];
    add(item: T) {
        this.items.push(item);
    }
    getAll(): T[] {
        return this.items;
    }
}
var repo = new Repository<string>();
repo.add("A");
repo.add("B");
console.log(repo.getAll());