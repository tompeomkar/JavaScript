console.log("---for loop---");

let n = prompt("Enter value of n:");

for(let i=0; i<n; i++)
{
    console.log(i + ". Hello");
}

console.log("\n\n---While loop---");

let i=0;

while(i <=5)
{
    console.log(i + ". Good Morning");
    i++;
}



console.log("\n\n---do while loop---");
let d=0;
do{
    console.log("Good Morning");
    d++;
}
while(d<5);


console.log("\n\n---for of loop---");

let str= "HelloWorld";
let size=0;
let str2="none"

for(let i of str)
{
    console.log("i = " + i);

   size++;
}

//string litral
console.log(`length of ${str} is ${size}`);


//for in loop
console.log("\n\n ---for in loop---");

let student = 
{
    name: "Omkar",
    result: "pass",
    
};

for(let key in student)
{
    console.log(`key = ${key}\tvalue = ${student[key]}`);
}






