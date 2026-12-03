import { readFileSync } from "node:fs";

const filePath = "src/2026/day-03/input.txt";
const input = readFileSync(filePath, "utf-8");

const solution = solvePuzzle(input);
console.log("Part 1 answer:", solution);

function solvePuzzle(input: string): number
{
    // Get length of one 'row'
    let rowLength = input.indexOf("\n");

    // Account for Windows-style line endings (\r\n)
    rowLength -= (input[rowLength - 1] === "\r") ? 1 : 0;

    // Remove new-line characters from input
    const flattenedInput = input.replace(/\r?\n/g, "");
    const target = "#";

    let squareCount = 0;

    for (let i = 0; i < flattenedInput.length; i++)
    {
        if (flattenedInput[i] === target)
        {
            const corner1Index = i;

            for (let j = corner1Index + 1; j % rowLength !== 0; j++)
            {
                if (flattenedInput[j] === target)
                {
                    const corner2Index = j
                    const sideLength = corner2Index - corner1Index;

                    const corner3Index = corner1Index + (sideLength * rowLength);
                    const corner4Index = corner3Index + sideLength;

                    if (flattenedInput[corner3Index] === target && flattenedInput[corner4Index] === target)
                    {
                        squareCount++;
                    }
                }
            }
        }
    }

    return squareCount;
}