"use strict";
// Create a TypeScript program that calculates the area of a rectangle using type annotations
// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
// Create an enum for days of the week and print the current day
Object.defineProperty(exports, "__esModule", { value: true });
const rectArea = function (length, width) {
    return length * width;
};
function sumN(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}
console.log(rectArea(5, 10)); // 50
console.log(sumN(1, 2, 3, 4, 5)); // 15
var DaysOfWeek;
(function (DaysOfWeek) {
    DaysOfWeek[DaysOfWeek["Sunday"] = 0] = "Sunday";
    DaysOfWeek[DaysOfWeek["Monday"] = 1] = "Monday";
    DaysOfWeek[DaysOfWeek["Tuesday"] = 2] = "Tuesday";
    DaysOfWeek[DaysOfWeek["Wednesday"] = 3] = "Wednesday";
    DaysOfWeek[DaysOfWeek["Thursday"] = 4] = "Thursday";
    DaysOfWeek[DaysOfWeek["Friday"] = 5] = "Friday";
    DaysOfWeek[DaysOfWeek["Saturday"] = 6] = "Saturday";
})(DaysOfWeek || (DaysOfWeek = {}));
const currentDay = new Date().getDay();
console.log(`Today is: ${DaysOfWeek[currentDay]}`);
//# sourceMappingURL=task1.js.map