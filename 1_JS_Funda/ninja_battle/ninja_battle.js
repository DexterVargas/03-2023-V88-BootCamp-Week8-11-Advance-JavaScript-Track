'use strict'
let ninja1 = {
	hp: 100,
	strength: 15,
	attack: function() {
		let damage = Math.ceil(Math.random()*this.strength);
		ninja2.hp -= damage;
		console.log(`Ninja1 attacks Ninja2 and does a damage of ${damage}!   Ninja1 health: ${this.hp}.  Ninja2 health: ${ninja2.hp}`);
	}
}
let ninja2 = {
	hp: 150,
	strength: 10,
	attack: function() {
		let damage = Math.ceil(Math.random()*this.strength);
		ninja1.hp -= damage;
		console.log(`Ninja2 attacks Ninja1 and does a damage of ${damage}!   Ninja2 health: ${this.hp}.  Ninja1 health: ${ninja1.hp}`);
	}
}
let rounds = 1;
while (rounds<=10) {
	console.log('=====Round'+rounds+'=====');
	ninja1.attack();
	ninja2.attack();
	rounds++;
	if (rounds>10) {
		if (ninja1.hp > ninja2.hp) {
			console.log('Ninja1 WINS!!!!!');
		}else{
			console.log('Ninja2 WINS!!!!!');
		}
	}
}
