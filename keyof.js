"use strict";
// 1 ==> TypeScripts KeyOf ?
;
function printP(P, pro) {
    console.log(pro);
    console.log(p[pro]);
}
var p = { name: "Max", age: 27 };
printP(p, "name");
function createString(pro, value) {
    return { [pro]: value };
}
console.log(JSON.stringify(createString("Hello", "Ganesh")));
