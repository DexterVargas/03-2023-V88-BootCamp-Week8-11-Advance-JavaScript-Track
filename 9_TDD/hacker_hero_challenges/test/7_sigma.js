const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("7. Is sigma?", () => {
	it('sigma(num), should return the sum of all positive integers up to number (inclusive).', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		expect(testCase.sigma(3)).to.equal(6);	
		// expect(testCase.sigma(5)).to.equal(15);		
		// expect(testCase.sigma(6)).to.equal(21);	
		// expect(testCase.sigma(8)).to.equal(36);		
	});
});
