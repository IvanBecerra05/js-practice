/* 
we can put any type in a variable. for example, a variable can at one moment be a string and then store a number:
*/

"use strict";

//no error
let message = "Hello";
message = 12345;

/* programming languages that allow such things, such as javascript, are called "dynamically typed", 
meaning that there exist data types, but variables are not bound to any of them. 

besides regular numbers, there are so-called "special numeric values" which also belong to this data type: 
Infinity, -Infinity and NaN. 

Infinity represents the mathematical infinity, is a special value thats greater than any number. 

NaN represents a computational error. it is a result of an incorrect or an undefined mathematical operation
NaN is stick, any further mathematical operation on NaN returns NaN

alert( NaN + 1 ); returns NaN
alert( 2 * NaN ): returns NaN
alert( "not a number" / 2 - 1 ); returns NaN

so if theres a NaN somewhere in a mathematical expression, it propagates to the whole result

BIGINT 

in javascript, the number type cannot safely represent integrer values greater than (2¨53-1), so to say, all odd integers greater 
than that cant be stored at all in the number type. 

bjgint type was recently added to the language to represent integers of arbitrary lenght. 
a bigint value is created by appending n to the end of an integer:

const bigInt = 1234567890123456789012345678901234567890n;

STRING

let str = "Hello";
let str = 'Single quotes are ok too';
let phrase = 'can embed another ${str}';

there are 3 types of quotes. "double", 'simple' and `backticks`

double and single quotes are "simple" quotes. theres practically no difference between them in javascript. 
backticks are the extended functionality quotes, they allow us to embed variables and expressions into a string by wrapping them
in ${...}, for example: 

let name = "John";

// embed a variable
alert( `Hello, ${name}!` ); // Hello, John!

// embed an expression
alert( `the result is ${1 + 2}` ); // the result is 3

*/