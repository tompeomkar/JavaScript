let n = prompt("Enter value of n:");
let sum=0;
for(let i =1; i<=n; i++)
{
   sum = sum + i;
}

console.log(`\n\nSum of ${n} is ${sum}`);

console.log("\n\n\n---Q2[Even number]---");

let range  = prompt("Enter number range:");

for(let i=0; i<=range; i++)
{
    if(i==0){
      console.log(`${i} = neutral`);
    }
    else if(i%2==0)
    {
        console.log(`${i} = even`);
    }
    else
    {
        console.log(`${i} = odd`);
    }

} 


