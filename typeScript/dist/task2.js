"use strict";
// Task
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
        this.name = name;
        this.age = age;
        this.email = email;
    }
    displayInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`);
    }
}
// 2. Union Types
function handleInput(input) {
    if (typeof input === "string") {
        console.log(`String input received: ${input.toUpperCase()}`);
    }
    else if (typeof input === "number") {
        console.log(`Number input received: ${input * 2}`);
    }
}
class Shape {
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    calculateArea() {
        const area = Math.PI * Math.pow(this.radius, 2);
        return area;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
}
// Testing the functionality
// Test the Employee class
const emp = new Employee("John Doe", 30, "john.doe@example.com");
emp.displayInfo();
// Test the union type function
handleInput("Hello World");
handleInput(42);
// Test the shape classes
const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);
const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
//# sourceMappingURL=task2.js.map