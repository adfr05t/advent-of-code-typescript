import { error } from "node:console";

function min(a: number, b: number)
{
    if (a <= b)
    {
        return a;
    }
    
    return b;
}

// Recursive function
function isEven(n: number): boolean
{
    if (n < 0 || !Number.isInteger(n))
    {
        console.log("Invalid input");
        return false;
    }

    if (n === 0) return true;
    if (n === 1) return false;

    return isEven(n - 2);
}

console.log(isEven(0));


// Bean counter
function countOccurances(candidate: string, target: string): number
{
    let count = 0;

    for (let i = 0; i < candidate.length; i++)
    {
        if (candidate[i] === target)
        {
            count++;
        }
    }

    return count;
}

console.log(countOccurances("BHbkyfbnhbbB", "y"));