// 1 ==> TypeScripts KeyOf ?

// (i) ==> KeyOf With Explicit keys ?

interface P { name: string, age: number };
function printP(P: P, pro: keyof P) {
    console.log(pro);
    console.log(p[pro]);
}
var p = { name: "Max", age: 27 };
printP(p, "name");


// (ii) ==> KeyOf With Index Signatures ?


type stringMap = { [key: string]: unknown };
function createString(pro: keyof stringMap, value: string):
    stringMap {
    return { [pro]: value };
}
console.log(JSON.stringify(createString("Hello", "Ganesh")));
