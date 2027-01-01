// My profile card - Carlos Ivan Becerra Quintero

"use strict";

//fist i declare the variables.
const FIRST_NAME = "Carlos";
const AGE = 21; 
const CITY = "Tlaquepaque";
let favoriteFood = "Lasaña";

//i show the message of greatings.
alert("Welcome to my profile!");

//i show every variable with aditional text. 
alert("Hi, my name is " + FIRSTNAME);
alert("Im " + AGE + " years old");
alert("I live in " + CITY);
alert("My favorite food is " + favoriteFood);

//i change the value of the favoriteFood variable.
favoriteFood = "Pizza"; 

//i present my new favorite food. 
alert("Now, my favorite food is " + favoriteFood); 


//bonus, show everything in one alert:
const message = "So, my name is " + FIRSTNAME + 
", Im " + AGE + " years old, I live in " + CITY + 
" and my favorite food is " + favoriteFood;

alert(message);

