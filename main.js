/*
  Arithmetic Operators
  + Addition
  - Subtraction
  * Multiplication
  / Division
  ** Exponentiation (ES7)
  % Modulus (Division Remainder)
  ++ Increment [ Post / Pre ]
  -- Decrement [ Post / Pre ]
*/

console.log( 10 + 2 );
console.log( 5 + "Ahmed" );

console.log( 8 - 5);
console.log( 7 - "Ahmed"); // NaN

console.log ( typeof NaN );

console.log( 5 * 5);
console.log( 5 * "Ahmed"); // NaN

console.log( 5 / 5);
console.log( 5 / "Ahmed"); // NaN

console.log( 10 % 2);
console.log( 13 % 2);
console.log( 5 / "Ahmed"); // NaN


/*
  - + Unary Plus [Return Number If Its Not Number]
  - - Unary Negation [Return Number If Its Not Number + Negates It]
  Tests
  - Normal Number
  - String Number
  - String Negative Number
  - String Text
  - Float
  - Hexadecimal Numeral System => 0xFF
  - null
  - false
  - true
*/

console.log( +100 );
console.log( +"100" );
console.log( +"-100" );
console.log( +"5.9" );
console.log( +"5.9" );
console.log( +0xFF );
console.log( +null );
console.log( +false );
console.log( +true );

console.log( -100 );
console.log( -"100" );
console.log( -"-100" );
console.log( -"5.9" );
console.log( -"5.9" );
console.log( -0xFF );
console.log( -null );
console.log( -false );
console.log( -true );

console.log(Number("100"))

/*
  Type Coercion (Type Casting)
  - +
  - -
  - "" - 2
  - false - true
*/

let a = "100";
let b = 20;
let c = true;

console.log ( a + b );
console.log ( +a + b );

console.log ( a + c );
console.log ( +a + c );

console.log ( +"" + c );
console.log ( "" - 2 );

console.log ( false + true );

console.log(a + b + c);
console.log(+a + b + c);

// Assignment operators

let j = 5;

j = 8;
j = j + 2;
j = j + 90;

j = j - 50;
j = j * 2;
j = j / 5;

j += 30; // j = j  + 30;
j -= 20;
j /= 10;

console.log(j);


/*
  Challenge 1
*/

 let h = 10;
 let l = "20";
 let k = 80;
console.log(++h  +h++);
// console.log(++a + -b + +c++ - -a++ + +a);
// console.log(--c + +b + --a * +b++ - +b * a + --a - +true);

/*
  [++a] [+] 12 + 1 + 1
  [++a]
  - Value: 11 + 10 = 21
  - Explain: pre incremant
  [+]
  - Explain: unary plus and concetanition
*/

/*
  [++a] [+]
  [++a]
  - Value: 23 + 10 = 33 - 10  = 22 + 1 = 23 + 10 = 33
  - Explain: pre incremant and post
  [+]
  - Explain: unary plus and concetanition
*/

/*
  [++a] [+]
  [++a]
  - Value: = 33 - 10 = 22 * 10 = 220 - 10 = 210
  - Explain: pre incremant
  [+]
  - Explain: unary plus and concetanition
*/

let d = "-100";
let e = "20";
let f = 30;
let g = true;

// Only Use Variables Value
// Do Not Use Variable Twice

console.log( +e * -d); // 2000
console.log( ++e * ++g + -d + ++f ); // 173

t = 10;
console.log(++t + -b + +c++ - -t++);
console.log(t);

/*
  Number
  - Double Precision
  - Syntactic Sugar "_"
  - e
  - **
  - With Decimal
  - Number + BigInt
  - Number Min Value
  - Number Max Value
*/

console.log(1000000);
console.log(1e6);
console.log(10 ** 6);
console.log(10 * 10 * 10 * 10 * 10 * 10 );
console.log(1000000.000);

console.log(typeof Number)
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MAX_VALUE)
console.log(Number.MAX_VALUE + 5454848845)

/*
  Number Methods
  - Two Dots To Call A Methods
  - toString()
  - toFixed()
  - parseInt()
  - parseFloat()
  - isInteger() [ES6]
  - isNaN() [ES6]
*/

console.log((500).toString());
console.log(500.45.toString());

console.log((500.984659).toFixed(2));

console.log(parseInt(5458.4668))
console.log(parseFloat(5458))

console.log(Number.isInteger("5458"));
console.log(Number.isInteger(100.500));

console.log(Number.isNaN(5458));
console.log(Number.isNaN("gfd"));

console.log(Number("100"))
console.log(Number("100 Ahmed"))
console.log(+("100 Ahmed"))

console.log(parseInt("100.555 Ahmed"))
console.log(parseInt("Ahmed 100 Ahmed"))

/*
  Math Object
  - round()
  - ceil()
  - floor()
  - min()
  - max()
  - pow()
  - random()
  - trunc() [Es6]
*/

console.log(Math.round(4.6));
console.log(Math.round(4.1));

console.log(Math.ceil(4.9));
console.log(Math.ceil(4.1));

console.log(Math.floor(4.9));
console.log(Math.floor(4.1));

console.log(Math.min(10 , 15 , 14 , -50));
console.log(Math.max(10 , 15 , 14 , -50));

console.log(Math.pow(4 , 2));

console.log(Math.random());

console.log(Math.trunc(99.56));

// Task 1

// Replace ? With Arithmetic Operators
console.log(10 - 20 + 15 - 3 - 190 + 10 + 400); // 0


console.log(10 - 20 + 15 - 3 - 190 + 10 + 400); // 0


// Task 2

let num = 3;

// Solution One
console.log( num + true + true +  true ); // 6

// Solution Two
console.log( num * num - num ); // 6

// Soultion Three
console.log(num / num + num + true + true); // 6

// Soultion Four
console.log(num + num + num - num); // 6

// Solution Five
console.log(num * (true + true)); // 6

// Solution Six
console.log(++num + ++num - num + true + true); // 6


let nm = "10";

// Solution One
console.log(+nm + +nm); // 20

// Solution Two
console.log(Number(nm) + Number(nm)); // 20

// Solution Three
console.log(parseInt(nm) + parseInt(nm)); // 20

// Solution Four
console.log(nm * (true + true)); // 20


let points = 10;

// Write Your Code Here
// console.log(++points + ++points + ++points)
// console.log(points); // 13

// Write Your Code Here
// console.log(points / (true + true) + true + true + true )
// console.log(points); // 8;