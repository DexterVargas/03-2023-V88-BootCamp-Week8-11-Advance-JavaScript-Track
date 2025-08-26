/**
 * 1. Use ES5 Syntax - where methods are directly added inside the function
 */
// function Desk(name) {
// 	this.name = name;
// 	this.x = 0;
// 	this.y = 0;
// 	this.color = "black";
// 	this.mov = function(x, y) {
// 		this.x = x;
// 		this.y = y;
// 	}
// 	this.updateColor = function(new_color) {
// 		this.color = new_color;
// 		// console.log(this.color);
// 		return this;
// 	}
// 	// console.log(this.name , this.color);
// }
// var desk1 = new Desk("oak desk");
// var desk2 = new Desk("maple desk");
// desk1.updateColor("brown");

/**
 * 2. Use ES5 Syntax but this time using prototype to add methods
 */
// function Desk(name) {
// 	this.name = name;
// 	this.x = 0;
// 	this.y = 0;
// 	this.color = "black";
// 	console.log(this.name , this.color);
// }
// Desk.prototype.mov = function(new_x, new_y) {
// 	this.x = new_x;
// 	this.y = new_y;
// }
// Desk.prototype.updateColor = function(new_color) {
// 	this.color = new_color;
// }
// var desk1 = new Desk("oak desk");
// var desk2 = new Desk("maple desk");
// desk1.updateColor("brown");


/**
 * 3. Use ES6 Class syntax
 */
class Desk{
	constructor(name){
		this.name = name;
		this.x = 0;
		this.y = 0;
		this.color = "black";
	}
	mov(x, y) {
		this.x = x;
		this.y = y;
		console.log(this.x, this.y);
		return this;
	}
	updateColor(new_color){
		this.color = new_color;
		console.log(this.color);
		return this;
	}
}

const desk1 = new Desk("oak desk");
const desk2 = new Desk("maple desk");
desk1.updateColor("brown").mov(5,10);