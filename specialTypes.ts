// 1 ==> TypeScripts specialtypes ?

// (i) ==> Any Data Types in Ts ?

// (a) ==>
var a:any=10;
console.log(a);
a="Ganesh";
console.log(a);
a=true;
console.log(a);


// (ii) ==> Unknown Data Types in Ts ?

// (a) ==>

var b:unknown=100;
console.log(b);
b="Ganesh";
console.log(b);
b=true;
console.log(b);


// (b) ==>

var b:unknown="hello";
if(typeof b ==="string"){
    console.log(b.toUpperCase());
}


// (c) ==>

function fetchData(n:unknown){
    if(typeof n ==="number"){
        console.log(n*2);
    }else{
        console.log("Not A Number");
    }
}
fetchData(20);
fetchData("Hello")