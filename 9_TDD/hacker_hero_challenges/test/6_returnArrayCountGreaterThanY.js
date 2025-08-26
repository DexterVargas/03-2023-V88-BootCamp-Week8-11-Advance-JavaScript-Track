const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("6. Greater than Y", () => {
	it('returnArrayCountGreaterThanY(arr, y), Given an array and a value Y, count and return the number of array values greater than Y.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		expect(testCase.returnArrayCountGreaterThanY([2,3,5], 4)).to.equal(1);	
		// expect(testCase.returnArrayCountGreaterThanY([2,3,5], 1)).to.equal(3);	
		// expect(testCase.returnArrayCountGreaterThanY([4,10,15], 10)).to.equal(1);
		// expect(testCase.returnArrayCountGreaterThanY([4,10,15], 20)).to.equal(0);	
	});
});
