'use strict'

// ------------------------------------------Start Foreach----------------------------------------------------------

// Create a function called foreach where the following code would work the way described below. Submit your assignment by attaching JS file.
//1 
// let result = foreach([1,2,3,4,5], function(num) { return num*2; });
// console.log(result); //this should log [2,4,6,8,10]

// //2
// result = foreach([1,2,3,"v88", "training"], function(val) { 
//     if(typeof(val) === 'number') { 
//         return 0;
//     }
//     else {
//         return val;
//     }
// });
// console.log(result); //this should log [0,0,0,"v88","training"];

// //3
// result = foreach([1,2,3,"hello"], function(val) { return typeof(val); });
// console.log(result); //this should log ["number", "number", "number", "string"];


/**
 * 1: My function foreach
 */
function foreach(arr, operation){
	let index = 0;
	while (index < arr.length) {
		arr[index] = operation(arr[index]);
		index++;
	}
	return arr; 
}

// ------------------------------------------End Foreach----------------------------------------------------------



// ------------------------------------------Start Filter----------------------------------------------------------

// Create a function called filter where it filters out any value in the array that doesn't meet the condition as specified in the callback function.  For example,
// /*1*/
// let result = filter([1,2,3,4,15], function(val) { return val<10; }); //this filters each value in the array and only allows values that is less than 10
// console.log(result); //this should log [1,2,3,4]

// /*2*/
// result = filter([1,2,3,4,15], function(val) { return val<3; }); //only allows values that is less than 3
// console.log(result); //this should log [1,2]


/**
 * 2: My function filter
 */
function filter(arr, operation){
	let index = 0;
	let filteredArr = [];
	while (index < arr.length) {
		if (operation(arr[index])) {
			filteredArr.push(arr[index]);
		} 
		index++;
	}
	return filteredArr; 
}

// ------------------------------------------End Filter----------------------------------------------------------




// ------------------------------------------Start Reject----------------------------------------------------------

// Create a function called reject that acts the opposite of the filter function.  For example, have it reject any value in the array that meets the requirement specified in the callback function.  For example,

// /*1*/
// let result = reject([1,2,3,4,15], function(val) { return val<10; }); //rejects any value that is less than 10
// console.log(result); //this should log [15]

// /*2*/
// result = reject([1,2,3,4,15], function(val) { return val<3; }); //rejects any value that is less than 3
// console.log(result); //this should log [3,4,15]


/**
 * 3: My function reject
 */
function reject(arr, operation){
	let index = 0;
	let filteredArr = [];
	while (index < arr.length) {
		if (!operation(arr[index])) {
			filteredArr.push(arr[index]);
		} 
		index++;
	}
	return filteredArr; 
}

// ------------------------------------------End Reject----------------------------------------------------------