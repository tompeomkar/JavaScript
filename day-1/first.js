document.write("<h1>Basic Variable Types</h1>");

console.log("Welcome to js");

a=10;
b=20;
console.log("a=" + a + "-->" + typeof a);
console.log(b);

a=50;
console.log("a=" + a + "-->" + typeof a);

a="Omkar";
console.log("a=" + a + "-->" + typeof a);

// is allowed in different block-->let redeclaration
{
    let a=10;
    console.log("a=" + a + "-->" + typeof a);
}

{
    let a=true;

    console.log("a=" + a + "-->" + typeof a);
}

{
    let a;

    console.log("a=" + a + "-->" + typeof a);

    const b=10;

console.log("b=" + b + "-->" + typeof b);


}

let str="omkar";
console.log("str=" + str + "-->" + typeof str);

let newStr = str + 10;

console.log("newStr=" + newStr + "-->" + typeof newStr);

