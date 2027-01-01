/* 
    VARIABLES
*/ 

"use strict";

/*

// the statement below creates a variable with the name "message"

let message; 

// now we can put some data into it by using the assignment operator =:

message = 'Hello';

// the string is now saved into the memory areas associated with the variable. we can access it using the variable nane: 

alert(message);

// to be concise, we can combine the variable declaration and assignmnent into a single line: 

let answer = 'World';

alert(answer);

// we can also declare multiple variables in one line: 

let user = 'John', age = 24, height = 1.83;

// the multiline variant is a bit longer, but easier to read: 

let usr = 'John';
let agee = 25; 
let heght = 1.83;

// or even like this:

let userr = 'John',
agge = 25, 
heeight = 1.83;

/* 

in older scripts, you may find also another keyword: var insted of let: 

var message = 'Hello';

the var keyword is almost the same as let. it also declares a variable but in a slightly different "old-school" way. 



let mensaje;

mensaje = 'Hello!';

mensaje = 'World!'; // value changed

alert(mensaje);

/* 
when the value is changed, the old data is removed from the variable. 
we can also declare two variables and copy the data from one into the other. 



let hello = 'Hello world!'; 
let message; 

message = hello; 

alert(hello);
alert(message);

a variable should be declared only once. 
a reapeared declaration of the same variable is an error: 

let message = "this";

let message = "that";

so, we should declare a variable once and then refer to it without let. 


there are two limitations on variable names in javascript:
- the name must contain only letters, digits, or the symbols $ and _.
- the first character must not be a digit. 

case matters, variables named apple and APPLE are two different variables. 

there is a list of reserved words, which cannot be used as variable names because they are used by the language itself. 
for example: let, class, return and function are reserved. 

Normally we need to define a variable before using it. but in the old times, it was technically posible to create a variable by
a mere assigment of the value without using let. this still works now if we dont put use strict in our scripts to maintain 
compatibilitiy with the old scripts. 

num = 5; 

alert(num);

but this is a bad practice. 


CONSTANTS

to declare a constant variable, use const insted of let: 

const myBirthday = '18.04.1982';

variables declared using const are called constants, they cannot be reassigned, an attempt to do so would cause an error. 


UPPERCASE CONSTANTS

there is a widespread practice to use constants as alises for difficult-to-remember values that are known before executions. 

for instance, lets make constants for colors in so-called "web" format:

const COLOR_RED = "#F00";
const COLOR_GREEN = "#0F0";
const COLOR_BLUE = "#00F";
const COLOR_ORANGE = "#FF7F00";

and when we need to pick a color:
let color = COLOR_ORANGE; 
alert(color);

SUMMARY

we can declare variables to store data by using the var, let or const keywords.

- let is a modern variable declaration 
- var is an old school variable declaration 
- const is like let but the variable value cant be changed. 

variables should be named in a way that allows us to easily undersstand whats inside them. 

*/

let name = "John";
let admin;

admin = name; 

let planetEarth; 
let nameCurrentVisitor; 

const BIRTHDAY = '18.04.1982';
const age = someCode(BIRTHDAY);

alert(admin);

