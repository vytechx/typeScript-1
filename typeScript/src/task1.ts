// Create a TypeScript program that calculates the area of a rectangle using type annotations
// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
// Create an enum for days of the week and print the current day

const rectArea = function(length: number, width: number): number {
    return length * width;
};

function sumN(...numbers: number[]):number{
    let sum:number = 0;
    for (let num of numbers){
        sum += num;
    }
    return sum;
}

console.log(rectArea(5, 10)); // 50
console.log(sumN(1, 2, 3, 4, 5)); // 15

enum DaysOfWeek {
    Sunday,
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday
}

const currentDay: DaysOfWeek = new Date().getDay();
console.log(`Today is: ${DaysOfWeek[currentDay]}`);