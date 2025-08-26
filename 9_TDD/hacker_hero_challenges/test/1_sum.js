const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("1. Sum of 2 Number", () => {
	it('sum(num1, num2) should returns the sum of the two numbers passed as its arguments.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		expect(testCase.sum(3,2)).to.equal(5);
		// expect(testCase.sum(3,10)).to.equal(13);
		// expect(testCase.sum(-3,4)).to.equal(1);
		// expect(testCase.sum(-5,10)).to.equal(5);
	});
});
