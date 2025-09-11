//1. Declare a variable with let and const examples
let age = 21;   
age = 22;       

const pi = 3.14;  
   



//2. Difference between == and ===


console.log(5 == "5");   
console.log(5 === "5"); 

//3. How to declare control statements

//Control statements: if, if-else, switch, for, while, do-while.

let num = 10;

if(num > 5){
  console.log("Greater than 5");
}else{
  console.log("Not greater");
}

//4. Calculator program with arithmetic operators
let a = 10, b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);

//5. Difference between return keyword and function call


function square(x){
  return x * x;   // return sends result back
}

console.log(square(5));  

//8. Syntax for for loop to print "artificial" string
for(let i=1; i<=5; i++){
  console.log("artificial");
}

//9. Reverse a for loop from 50 to 1
for(let i=50; i>=1; i--){
  console.log(i);
}

//10. Examples of data types & how functions work
//Data Types:
let name = "John";     
let Age = 25;          
let isStudent = true;  
let marks = [85, 90];  
let person = {name:"John", age:25}; 
let x;                 
let y = null;          

//Function Example:
function greet(user){
  return "Hello " + user;
}

console.log(greet("Pandi"));