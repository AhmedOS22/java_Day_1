/*
  Data Types Intro
  - String
  - Number
  - Array => Object
  - Object
  - Boolea
  - null
*/

console.log("Ahmed Osama");
console.log(typeof "Ahmed Osama");
console.log(typeof 200);
console.log(typeof 200.55);
console.log(typeof [100 , 200 , 300]);
console.log(typeof ["A" , "B" , "C"]);
console.log(typeof {name : " Ahmed" , age : 21});
console.log(typeof true);
console.log(typeof false);
console.log(typeof undefined);
console.log(typeof null);

// Variables Introduction

var user = "ahmed";
var age = 21;

console.log(user);
console.log(age);

/* Var, Let, Const
  - Redeclare ()
  - Access Before Declare ()
  - Variable Scope Drama [] ()
*/


let a = 5;
console.log(a);

// String Syntax And Character Escape Sequences

console.log("Ahmed Osama 'Mohamed'");
console.log('Ahmed Osama "Mohamed"');
console.log("Ahmed Osama \"Mohamed\"");
console.log("Ahmed \\ Osama \"Mohamed\"");
console.log("Ahmed\
  Osama\
  Mohamed");
console.log("Ahmed \nOsaam \nMohamed");

//  Concatenation

let b = "Ahmed";
let c = "Osaam";

// document.write(b + c + "\n");
// document.write(b + " " + c);
// console.log(b + " " + c);
// console.log(b , c);

// Template Literals Template Strings

let x = "Ahmed";
let y = "Osama";
let z = "Mohamed";

// console.log( x + " " + "\n" + y + " " + z);

// console.log(`${x} ${y} ${z}`);
// document.write(`${y} ${x} `);


// Template Literals
let titile = "Ahmed";
let pargraphe = "Java";

let begine = `
    <div class="card">
      <div class="child">
        <h2> ${titile} </h2>
        <p> ${pargraphe} </p>
       </div>
     </div>
`;
document.write(begine);



//////////////////////////////////////////////////////
// Task 1

let numberOne = 10;
let numberTwo = 20;

console.log( numberOne + "" + numberTwo );
console.log(typeof (numberOne + numberTwo));
console.log(` ${numberOne}${numberTwo} `);
console.log(` ${typeof (numberOne + numberTwo)}`);
console.log( numberOne+
  "\n"+numberTwo
)
console.log(`${numberTwo}
${numberOne}`
)


//////////////////////////////////////////////////////
// Task 2


console.log(elzero.innerHTML); // object
console.log(typeof elzero); // object

//////////////////////////////////////////////////////
// Task 3

let m = "`I'm In";
let n = "\\";
let s = "Love \\ \"\"\" '''";
let d = "++ With ++";
let q = "\"\"\"\"\"\"";
let t = "\"\"JavaScript\"\"``";


console.log( m + "\n" + n + "\n" + s + "\n" + d + "\n" + q + "\n" + t);

//////////////////////////////////////////////////////
// Task 4


let p = 21;
let o = 20;

let v = o + "" + p;

console.log( "_" + p + "_" + v + "_" + v + "_" + o + "_"); // _21_2021_2021_2021_20_


//////////////////////////////////////////////////////
// Task 5

var pagTitle = "Elzero"; pagDescription = "Elzero Web School"; pagDate = "25/10";

let card = `
  <div>
    <h1> Hello ${pagTitle} </h1>
    <p>${pagDescription}</p>
    <span>${pagDate}</span>
  </div>
`;
document.write(card.repeat(4));