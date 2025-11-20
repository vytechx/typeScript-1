import { add, subtract } from "./math";
import { capitalize, logMessage } from "./utils";

// Example usage of math functions
const sum = add(10, 5);
const difference = subtract(10, 5);
console.log(`Sum: ${sum}, Difference: ${difference}`);

// Example usage of utils functions
const capitalizedString = capitalize("hello world");
logMessage(capitalizedString);