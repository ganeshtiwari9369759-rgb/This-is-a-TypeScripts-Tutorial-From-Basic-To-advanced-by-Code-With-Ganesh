"use strict";
// 1 ==> TypeScripts Classes ?
// (i) ==> Basic Classes in ts ?
class Person {
    name;
    constructor(name) {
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
    brand;
    speed;
    constructor(brand, speed) {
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
    name;
    password;
    age;
    constructor(name, password, age) {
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
    name;
    roll;
    constructor(name, roll) {
        this.name = name;
        this.roll = roll;
    }
    getRoll() {
        return this.roll;
    }
}
var s1 = new Student("Ganesh", 21);
console.log(s1.name);
console.log(s1.getRoll());
// (v) ==> Readonly Properties in Ts ?
class Book {
    title;
    constructor(title) {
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
    name;
    constructor(name) {
        this.name = name;
    }
}
class Donkey extends Mahesh {
    constructor(name) {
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
    Age = 0;
    get age() {
        return this.Age;
    }
    set age(value) {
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
    static square(n) {
        return n * n;
    }
}
console.log(Math.PI);
console.log(Math.square(4));
// (xi) ==> Abstract Classes (Advanced) in Ts ?
class Shape {
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return 3.14 * this.radius * this.radius;
    }
}
var c = new Circle(2);
console.log(c.area());
class Bike {
    start() {
        console.log("Bike Started");
    }
}
var c3 = new Bike();
c3.start();
// (xiii) ==> Generics in Classes in ts ?
class Box {
    content;
    constructor(value) {
        this.content = value;
    }
    getContent() {
        return this.content;
    }
}
var n = new Box(100);
console.log(n.getContent());
var s = new Box("Hello");
console.log(s.getContent());
// (xiv) ==> SingleTon Pattern In ts ?
class SingleTon {
    static instance;
    constructor() { }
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
