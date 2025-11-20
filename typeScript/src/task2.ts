// Task

// 1. 
    // Create an interface Person with properties like name, age, and email.
    // Implement this interface in a class Employee and add a method to display employee info

// 2. 
    // Write a program that uses union types to handle different types of inputs (e.g., string or number)
    // You will hava a handleInput function that will take both string and number input, do something based on input type

// 3. 
    // Create an abstract class Shape with an abstract method calculateArea()
    // Extend it with classes like Circle and Rectangle
    // Implement calculateArea in child classes


// 1. Interface and Class Implementation
interface Person {
    name: string;
    age: number;
    email: string;
}

class Employee implements Person {
    constructor(public name: string, public age: number, public email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    displayInfo(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`);
    }
}

// 2. Union Types
function handleInput(input: string | number): void {
    if (typeof input === "string") {
        console.log(`String input received: ${input.toUpperCase()}`);
    } else if (typeof input === "number") {
        console.log(`Number input received: ${input * 2}`);
    }
}

abstract class Shape {
    abstract calculateArea(): number;
}


class Circle extends Shape {
    constructor(private radius: number) {
        super();
    }
    calculateArea(): number {
        const area: number = Math.PI * Math.pow(this.radius, 2);
        return area;
    }
}

class Rectangle extends Shape {
    constructor(private width: number, private height: number) {
        super();
    }
    calculateArea(): number {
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
