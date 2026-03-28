// 1 ==> Typescripts Tuples ?

// (i) ==>

var user:[string,number]=["Ganesh",21];
console.log(user);


// (ii) ==>

var person:[string,number,boolean]=["Ganesh",21,true];
console.log(person);


// (iii) ==> Accessing Tuples values ?

var person:[string,number,boolean]=["Ganesh",21,true];
console.log(person[0]);
console.log(person[1]);
console.log(person[2]);


// (iv) ==> Tuples With Optional Values ?

var person1:[string,number,boolean?]=["Ganesh",21];
console.log(person1);


// (v) ==> Tuples With Rest operators Values ?

var person2:[string,...number[]]=["Ganesh",21,35,65];
console.log(person2);

// (vi) ==> Tuples ReadOnly Values ?

var person3:readonly[string,number]=["Ganesh",21];
console.log(person3);


// (vii) ==> Tuples With Named Elements Readable codes Values ?

var person4:[name:string,age:number]=["Ganesh",21];
console.log(person4);


// (viii) ==> Tuples in function returns Values ?

function getUser():[string,number]{
    return ["Ganesh",25];
}
var result=getUser();
console.log(result);


// (viii) ==> Tuples in function returns Values ?

var user1:[string,number]=["Ram",25];
var[name,age]=user1;
console.log("Name :",name);
console.log("Age :",age);


// (ix) ==> Tuples With Union types Values ?

var user2 : [string,number|boolean]=["Ganesh",21];
console.log(user2);


// (x) ==> Array Of Tuples ?

var user3 : [string,number][]=[["Ganesh",21],["Ram",20]];
console.log(user3);


// (xi) ==> Tuples With Push() ?

var user3 : [string,number][]=[["Ganesh",21],["Ram",20]];
user3.push(["Mahesh",20]);
console.log(user3);