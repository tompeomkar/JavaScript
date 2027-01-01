console.log("\n\n---string---")

let str = "abc";

console.log("str : " + str);
//console.log(`lenght of ${str} is ${str.length}`);
console.log("size : " + str.length);

console.log("\n\n---string literal---");
console.log(`lenght of ${str} is ${str.length}`);

console.log("\n\n---string methods---");
console.log("1.toUpperCase");

let str2 = "hello";
console.log("string : " + str2);

let newString = str2.toUpperCase();
console.log("New string : " + newString);

console.log("\n2.toLowerCase");

let str3 = "GooD";
console.log("string : " + str3);

let s = str3.toLowerCase();
console.log("New string : " + s);

console.log("\n3.concat");

let s1 = "hello";
let s2 = "world";
console.log("s1 : " + s1);
console.log("s2 : " + s2);

let add = s1.concat(s2);
console.log("New string : " + add);