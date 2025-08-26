// /**
//  * 
//  *  NOTE: SELECT ALL and Uncomment
//  * ctrl+A , ctrl+/
//  * or (recommended)
//  * Uncomment and Run it 1 by 1, reason: variables are the same
//  */

// /* add syntactically correct logic 
//      that can be multiple lines or not
//      which can be invoked below.
// */
// /* or you can create an instance with same goal of displaying a text: obj.print("I love Javascript!!!");  */

// // 1 function declaration---------------------------------------------------
// console.log('1 function declaration');
// function print_str(str) {
//     console.log(str);
// }

// print_str("I love Javascript!!!");  

// // 2 function expression----------------------------------------------------
// console.log('2 function expression');
// const print_str = function (str) {
//     console.log(str);
// }

// print_str("I love Javascript!!!");  

// // 3 arrow------------------------------------------------------------------
// console.log('3 Arrow function');
// const print_str = (str) => {
//     console.log(str);
// }

// print_str("I love Javascript!!!");  

// // 4 arrow no curly---------------------------------------------------------
// console.log('4 Arrow function, shorthand');
// const print_str = str => console.log(str);

// print_str("I love Javascript!!!");  

// // 5 ES5 class--------------------------------------------------------------
// console.log('5 ES5 class function');
// function IloveJS() {
//     this.print = function(str) {
//         console.log(str);
//     }
// }
// //ES5 proto
// console.log('5 ES5 with proto class function');
// function IloveJS() {
// }
// IloveJS.prototype.print = function(str) {
//     console.log(str);
// }

// let obj = new IloveJS();
// obj.print("I love Javascript!!!");

// // 6 ES6 class-------------------------------------------------------------
// console.log('6 ES6 class function');
// class  IloveJS{
//     print(str){
//         console.log(str);
//     }
// }

// let obj = new IloveJS();
// obj.print("I love Javascript!!!");

// // 7 plain object----------------------------------------------------------
// console.log('7 Object with function property');
// const obj = {
//     print: function (str) {
//         console.log(str);
//     }
// }

// obj.print("I love Javascript!!!");

// // 8 closures--------------------------------------------------------------
// console.log('8 Closures || function within function');
// function print_str(str) {
//     let speak = str;
//     function SpeakUp() {
//         console.log(speak);
//     }
//     SpeakUp();
// }

// print_str("I love Javascript!!!");

// // 9 IIFE-----------------------------------------------------------------
// console.log('9 Immediate Functions');
// //variation 1
// (function() {
//     function print_str(str) {
//          console.log(str);
//     }
//     print_str("I love Javascript!!!"); 
// })();
// //variation 2
// (function() {
//     function print_str(str) {
//          console.log(str);
//     }
//     print_str("I love Javascript!!!"); 
// }());
// //variation 3
// var my_Function = (function() {
//     function print_str(str) {
//          console.log(str);
//     }
//     print_str("I love Javascript!!!"); 
// })();
// //variation 4
// !function() {
//     function print_str(str) {
//          console.log(str);
//     }
//     print_str("I love Javascript!!!"); 
// }();

// //10 Function constructor------------------------------------------------------ 
// console.log('10 Bonus Constructor Function');       
// const print_str = new Function('str','console.log(str)');

// print_str("I love Javascript!!!"); 

