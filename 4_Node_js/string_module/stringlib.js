module.exports = function  (){
	return {
		concat: function(word1, word2) { 
			console.log(word1+word2);
		},
		repeat: function(word, times) {
			let repeat = '';
			for (let i = 1; i <= times; i++) {    
				repeat+=word;	
			}
			console.log(repeat);
		},
		toString: function(input) {
			console.log(String(input));
		},
		charAt: function(word, index) {
			console.log(word[index]);
		}
	}
};