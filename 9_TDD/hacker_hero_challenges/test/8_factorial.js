const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("8. Just the Facts", () => {
	it('factorial(num), given a number, returns the product (multiplication) of all positive integers from 1 up to number (inclusive).', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		// expect(testCase.factorial(3)).to.equal(6);	
		// expect(testCase.factorial(5)).to.equal(120);		
		// expect(testCase.factorial(7)).to.equal(5040);	
		expect(testCase.factorial(8)).to.equal(40320);		
	});
});
