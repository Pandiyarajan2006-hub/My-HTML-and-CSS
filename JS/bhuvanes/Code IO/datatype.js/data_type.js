//(Code IO)

//String Data type:-

let studentName = "Bhuvanes";
let mark = "100"
console.log(studentName, mark);

//Number data type:-
//const DATE_OF_BIRITH='12/07/2004';
//constage=calage (DATE_OF_BIRITH);
let sum = 543 + 245;
console.log(typeof sum);


//BigInt data type:-
//2^53 -1=900719925470991

let war = (900719925470991n)
console.log(war + 1n);//correct answer
console.log(war + 6n);// worng answer
console.log(war + 3n); //correct answer

console.log(typeof war)

let periya_number = (12345678910n)
console.log(periya_number + 2024n)

console.log(typeof periya_number)

//string data type:-
let intro = ('bhuvanes')
let warior = ('bhuvanes 23+1')
let link = `this is my comment`
console.log(intro)
console.log(warior)
console.log(link)
console.log(typeof intro, warior, link)


//EMBED METHOD:-
let embed = `123+321`
let volum = `1+2 = ${embed}`;// working answer venumna dobule or single or back codation kulla poda kudathu
console.log(volum)
console.log(typeof volum)

//For example:- etha dobule codation kulla engtha value kudukathanala answer will be show 
let s02 = 123 + 321
let s12 = `3+2+1 =${s02}`;
console.log(s02)
console.log(typeof s12)

//4.Boolen Data Type:-
let ismale = true;
console.log(typeof ismale)

//for example:-
let condition = 5 < 4;
let con = 4 < 5
console.log(con)// Answer will be true
console.log(condition)// Ans will be flase
console.log(typeof con, condition)// Boolean Data type will be show

//5. null data type

let name = null;
console.log(name)

//6.Undified value:-

let DOB;// Value Ethum assaign pannala apaitina Undified nu kadddum
console.log(DOB);


//Dyanamic Change akum vaule:-
let variable = 'Bhuvanes'
console.log(variable)
console.log(typeof variable)

variable = 123
console.log(variable)
console.log(typeof variable)

//this data
let bookName = "Harry Potter"
let bookpublisher = "code io"

//print the meassge use 
console.log(bookName, bookpublisher)

//console.log("bookName,bookpublisher") "" dobule condition kutha apatiye print akum bookName,bookpublisher Same apaitye print
//"/n" - Break line
//"/t" - space the some line



let company = 'sla';
let course = 'javascript';
{
    console.log(company + ' ' + course)
}
