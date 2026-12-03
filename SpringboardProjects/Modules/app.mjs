import { 
    capitalize,
    reverseString,
    countCharacters,
    add,
    multiply,
    isEven
 } from "./index.mjs";


let lowercase = "lowercase";
console.log(capitalize(lowercase));
console.log(reverseString(lowercase));
console.log(countCharacters(lowercase));


let five = 5;
let eight =  8;

console.log(add(five, eight));
console.log(multiply(five,eight));
console.log(isEven(five));
console.log(isEven(eight));