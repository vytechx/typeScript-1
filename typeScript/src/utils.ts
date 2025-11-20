export function capitalize(string: string): string { //simple function, does not do validation or trimming, but can be implemented
    return string.charAt(0).toUpperCase() + string.slice(1); 
}

export function logMessage(message: string): void {
    console.log("Your message: " + message);
}
