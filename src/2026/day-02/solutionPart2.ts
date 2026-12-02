import { readFileSync } from "node:fs";

enum Waypoints
{
    "r",
    "o",
    "y",
    "g",
    "b",
    "v"
}

const filePath = "src/2026/day-02/input.txt";
const input = readFileSync(filePath, "utf-8");

const solution = solvePuzzle(input);
console.log("Part 2 answer:", solution);

function solvePuzzle(input: string): number
{
    const rearrangedInput = (getMaxDistanceRoute(input));

    let currentPosition = Waypoints.r;
    let distanceTravelled = 0;

    for (let i = 0; i < rearrangedInput.length; i++)
    {
        const result =  moveRobot(rearrangedInput[i], currentPosition);
        distanceTravelled += result.distance;
        currentPosition = result.newPosition;
    }

    return distanceTravelled;
}

function getMaxDistanceRoute(input: string): string
{
    const maxDistanceRoute: string[] = [];

    for (let i = 0; i < 6; i++)
    {
        addToRoute(input, Waypoints[(6 - i) % 6], maxDistanceRoute);
    }

    return maxDistanceRoute.join("");
}

function addToRoute(input: string, candidate: string, maxDistanceRoute: string[])
{
    for (let i = 0; i < input.length; i++)
    {
        if (input[i] === candidate)
        {
            maxDistanceRoute.push(candidate);
        }
    }
}

function moveRobot(instruction: string, currentPosition: Waypoints): { distance: number, newPosition: Waypoints }
{
    const nextWaypoint = Waypoints[instruction as keyof typeof Waypoints];

    if (nextWaypoint > currentPosition)
    {
        return {
            distance: nextWaypoint - currentPosition,
            newPosition: nextWaypoint
        };
    }

    return {
        distance: nextWaypoint + 6 - currentPosition,
        newPosition: nextWaypoint
    };
}