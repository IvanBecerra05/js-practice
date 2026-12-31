/*  COMMENTS 

one line comments start with two foward slash characters //. 

the rest of the line is a comment. it may occupy a full line of its own or follow a statement.

LIKE HERE:


//This comment occupies a line of its own
alert('Hello');

alert('Hello'); //This comment follows the statement

//Multiline comments start with a foward slash and an asterisk /* and end with an asterisk and a forward slash */ 
// Like this:

/* An example woth two messages. 
This is a multiline comment. 

alert('hello');
alert('world');

/* Commenting out the code
alert('Hello');

alert('World');

/*  USE STRICT

the directive looks like a string "use string". when it is located at the top of a script, the whole script works the "modern" way. 
for example. 


"use strict";
//this code works the modern way. 

/*  As an adittion, "use strict" can be put at the beggining of a function. doing that enables strict mode in that function only. 
but usually people use it for the whole script.    


make sure that "use strict" is at the top of your scripts, otherwise strict mode may not be enabled, 


// strictmode isnt enabled here: 

alert("some code");
// "use strict" below is ignored--it must be at the top

"use strict";

// strict mode is not activated
// only comments may appear above "use strict".

*/
