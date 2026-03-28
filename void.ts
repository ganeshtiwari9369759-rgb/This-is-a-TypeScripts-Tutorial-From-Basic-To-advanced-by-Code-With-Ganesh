// 1==> TypeScripts void Data Types ?

// (i) ==>

var a : void="Ganesh";
console.log(a);


// (ii) ==>

function message():void{
    console.log("This is a Void Function");
}
message();


// (iii) ==>

function add(a:number,b:number):void{
    console.log("The Sum is : ",a+b);
}
add(5,6);


// (iv) ==>


var str = (name:string):void=>{
    console.log(str);
}
str("Ganesh");


// (v) ==>


function login():void{
    console.log("User Logged In SuccessFully");
}
login();
