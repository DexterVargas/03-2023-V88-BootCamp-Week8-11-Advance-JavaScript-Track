const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("10. 3's 5's", () => {
	it('threesFives(num), Create threesFives(n) that adds values from 1 and n (inclusive) if that value is not divisible by 3 or 5. Return the final sum.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		expect(testCase.threesFives(10)).to.equal(22);	
		// expect(testCase.threesFives(15)).to.equal(60);			
	});
});
