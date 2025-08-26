class StringModule{
	constructor(){

	}
	concat(word1, word2) { 
		console.log(word1+word2);
	}
	repeat(word, times) {
		let repeat = '';
		for (let i = 1; i <= times; i++) {    
			repeat+=word;	
		}
		console.log(repeat);
	}
	toString(input) {
		console.log(String(input));
	}
	charAt(word, index) {
		console.log(word[index]);
	}
}
module.exports = StringModule