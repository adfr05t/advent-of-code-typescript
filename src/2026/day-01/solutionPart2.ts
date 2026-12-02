import { readFileSync } from "node:fs";

const filePath = "src/2026/day-01/input.txt";
const input = readFileSync(filePath, "utf-8");

const solution = solvePuzzle(input);
console.log("Part 1 answer:", solution);

function solvePuzzle(input: string): number
{
    const idList = input.trim().split(/\r?\n/);
    const uniqueIds = new Set<string>(idList);
    const idTracker: { id: string, occurances: number }[] = [];

    for (const id of uniqueIds)
    {
        idTracker.push({ id: id, occurances: countOccurances(id, idList) });
    }

    idTracker.sort ((a, b) => a.occurances - b.occurances);

    let product = 1;

    for (let i = 0; i < 3; i++)
    {
        product *= Number(idTracker[i].id);
    }

    return product;
}

function countOccurances(id: string, idList: string[]): number
{
    let count = 0;

    for (const listId of idList)
    {
        if (id === listId)
        {
            count++;
        }
    }

    return count;
}