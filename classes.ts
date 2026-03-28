// 1 ==> TypeScripts Classes ?

// (i) ==> Basic Classes in ts ?

class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    greet() {
        console.log("Hello :", this.name);
    }
}
var p1 = new Person("Ganesh Tiwari");
p1.greet();


// (ii) ==> Basic Classes And Properties And Methods in ts ?

class Car {
    brand: string, speed: number;
    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }
    drive() {
        console.log(`${this.brand} is running at ${this.speed} KM/H`);
    }
}
var car1 = new Car("BMW", 120);
car1.drive();


// (iii) ==> Access Modifier (public,private,protected) in ts ?

class User {
    public name: string;
    private password: string;
    protected age: number;
    constructor(name: string, password: string, age: number) {
        this.name = name;
        this.password = password;
        this.age = age;
    }
    show() {
        console.log(this.name);
    }
}
var u1 = new User("Ganesh Tiwari", "12345", 21);
console.log(u1);
console.log(u1.name);
console.log(u1.password);
console.log(u1.age);


// (iv) ==> shortCut constructor (Parameter Properties) in ts ?

class Student {
    constructor(public name: string, private roll: number) { }
    getRoll() {
        return this.roll;
    }
}
var s1 = new Student("Ganesh", 21);
console.log(s1.name);
console.log(s1.getRoll());


// (v) ==> Readonly Properties in Ts ?

class Book {
    readonly title: string;
    constructor(title: string) {
        this.title = title;
    }
}
var b1 = new Book("TypeScripts Guide");
console.log(b1.title);


// (vi) ==> Inheritance (Extends) ?

class Animal {
    move() {
        console.log("Animal Is Moving");
    }
}
class Dog extends Animal {
    bark() {
        console.log("Dog Is barking");
    }
}
var d1 = new Dog();
d1.move();
d1.bark();


// (vii) ==> Methods Overriding in ts ?

class Ganesh {
    speak() {
        console.log("Animal Makes Sound");
    }
}
class Cat extends Ganesh {
    speak() {
        console.log("Cat Meows");
    }
}
var c1 = new Cat();
c1.speak();


// (viii) ==> Super KeyWord in ts ?

class Mahesh {
    constructor(public name: string) { }
}
class Donkey extends Mahesh {
    constructor(name: string) {
        super(name);
    }
    show() {
        console.log(this.name);
    }
}
var d2 = new Donkey("Tommy");
d2.show();


// (ix) ==> Getter And Setter in ts ?

class Gaya {
    private Age: number = 0;
    get age() {
        return this.Age;
    }
    set age(value: number) {
        if (value > 0) {
            this.Age = value;
        }
    }
}
var p = new Gaya();
p.age = 21;
console.log(p.age);


// (x) ==> Static properties & Methods in ts ?

class Math {
    static PI = 3.14;
    static square(n: number) {
        return n * n;
    }
}
console.log(Math.PI);
console.log(Math.square(4));


// (xi) ==> Abstract Classes (Advanced) in Ts ?

abstract class Shape {
    abstract area(): number;
}
class Circle extends Shape {
    constructor(public radius: number) {
        super();
    }
    area(): number {
        return 3.14 * this.radius * this.radius;
    }
}
var c = new Circle(2);
console.log(c.area());

// (xii) ==> Interface With Classes in Ts ?

interface Vehicle {
    start(): void
}
class Bike implements Vehicle {
    start() {
        console.log("Bike Started");
    }
}
var c3 = new Bike();
c3.start();


// (xiii) ==> Generics in Classes in ts ?

class Box<T> {
    content: T;
    constructor(value: T) {
        this.content = value;
    }
    getContent(): T {
        return this.content;
    }
}
var n = new Box<number>(100);
console.log(n.getContent());
var s = new Box<string>("Hello");
console.log(s.getContent());


// (xiv) ==> SingleTon Pattern In ts ?

class SingleTon {
    private static instance: SingleTon;
    private constructor() { }
    static getInstance() {
        if (!SingleTon.instance) {
            SingleTon.instance = new SingleTon();
        }
        return SingleTon.instance;
    }
}
var s2 = SingleTon.getInstance();
var s3 = SingleTon.getInstance();
console.log(s2 === s3);