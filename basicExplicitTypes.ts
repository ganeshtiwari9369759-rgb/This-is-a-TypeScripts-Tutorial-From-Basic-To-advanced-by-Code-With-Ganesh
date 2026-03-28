// 1 ==> TypeScripts Basic Explicit Types ?

// (i) ==>

var str:string="Hello Ganesh";
console.log(str);
console.log(typeof str);


// (ii) ==>

var n:number=100;
console.log(n);
console.log(typeof n);


// (iii) ==>

var a:boolean=true;
console.log(a);
console.log(typeof a);


// (iv) ==>

var a:boolean=false;
console.log(a);
console.log(typeof a);


// (v) ==>

var b:number[]=[10,20,30,40];
console.log(b);
console.log(typeof b);


// 2 ==> Functions With Explicit Function ?

// (i) ==>

function ganesh(name: string):string{
    return "Hello " + name;
}
console.log(ganesh("Ganesh Tiwari"));
