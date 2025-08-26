'use strict'

// Example 1

var a = 10;
function abc() {
    var a = 15;
    console.log('a is', a);
}
console.log('a really is', a);

// Example 2

var a = 10;
function abc() {
    var a = 15;
    console.log('a is', a);
}
abc();
console.log('a really is', a);

// Example 3

if(a == undefined) {
   console.log("a is declared but hasn't been set to a specific value yet");
}

// Example 4

if(a == undefined) {
   console.log("a is declared but hasn't been set to a specific value yet");
}
var a = 15;

// Example 5

var a = 15;
function abc(a){
   return a+10;
}
var final = abc(a);
console.log('final is', final);

// Example 6

var a = 15;
function abc(){
   a = a+10;
}
console.log('a is', a);

// Example 7

var a = 15;
function abc(){
   a = a+10;
}
console.log('a is', a);
abc();
console.log('a is', a);

// Example 8

var a = 15;
function abc(){
   var a = a+10;
}
console.log('a is', a);
abc();
console.log('a is', a);

// Example 9

var a = 15;
function abc(a){
   a = a +15;
}
console.log('a is', a);
abc();
console.log('a is', a);
