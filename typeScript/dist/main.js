"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { add, subtract } = require('./math');
const { capitalize, logMessage } = require('./utils');
// Example usage of math functions
const sum = add(10, 5);
const difference = subtract(10, 5);
console.log(`Sum: ${sum}, Difference: ${difference}`);
// Example usage of utils functions
const capitalizedString = capitalize("hello world");
logMessage(capitalizedString);
//# sourceMappingURL=main.js.map