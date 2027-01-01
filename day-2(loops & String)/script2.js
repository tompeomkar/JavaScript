console.log("\nGame - Number Guess");
let n = 75;
let num = prompt("Guess number:");

while(num !=n)
{
    if(num > n)
    {
        console.log("\nNumber is greater...");
         num = prompt("Guessed bigger number, Guess again:");
    }

    else if(num < n)
    {
        console.log("\nNumber is greater...");
        num = prompt("Guessed smaller number, Guess again:");
    }

}

console.log("\n\nCongratualltions you got it...")
