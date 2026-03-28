//  1 ==> TypeScripts Array methods and array ?

// (i) ==>

var a:number[]=[10,20,30,40,50];
console.log(a);
console.log(typeof a);


// (ii) ==>

var str:Array<string>=["Ganesh","Mahesh","Ayush"];
console.log(str);
console.log(typeof str);


// (iii) ==>

var mix:(number|string)[]=[1,"Ganesh",2,"Ayush"];
console.log(mix);
console.log(typeof mix);


// 2 ==> Array methods in TypeScripts ?

// (i) ==> Access The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
console.log(str[0]);
console.log(str[1]);


// (ii) ==> delete The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
delete str[0];
console.log(str);


// (iii) ==> Update The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str[1]="Mango";
console.log(str);


// (iv) ==> push The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.push("Ganesh");
console.log(str);


// (v) ==> pop The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.pop();
console.log(str);


// (vi) ==> shift The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.shift();
console.log(str);


// (vii) ==> unshift The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.unshift("Ganesh");
console.log(str);


// (viii) ==> sort The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.sort();
console.log(str);

// (ix) ==> reverse The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
str.reverse();
console.log(str);


// (x) ==> concat The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
var str2 : string[]=["Orange","Papaya"];
var str3=str.concat(str2);
console.log(str3);


// (xi) ==> Join The Array Elements in ts ?

var str : string[]=["Apple","Banana"];
var str2 : string[]=["Orange","Papaya"];
var str3=str.concat(str2);
var str4=str3.join("-");
console.log(str4);


// (xii) ==> slice The Array Elements in ts ?


var a:number[]=[10,20,30,40,50];
var b=a.slice(1,4);
console.log(b);


// (xii) ==> splice The Array Elements in ts ?


var a:number[]=[10,20,30,40,50];
a.splice(1,0,4,6);
console.log(a);


// (xiii) ==> isArray() The Array Elements in ts ?


var a:number[]=[10,20,30,40,50];
var c = Array.isArray(a);
console.log(c);


// (xiv) ==> isArray The Array Elements in ts ?


var n:number=10;
var c = Array.isArray(n);
console.log(c);


// (xv) ==> isArray The Array Elements in ts ?


var str:string="Ganesh";
var c = Array.isArray(str);
console.log(c);


// (xvi) ==> isArray The Array Elements in ts ?


var n1:number[]=[10,20,30,40];
if(Array.isArray(n1)){
    console.log("It is an Array ");
}
else
{
    console.log("It is Not an array");
}