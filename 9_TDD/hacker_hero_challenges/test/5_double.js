const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("5. Calling double", () => {
	it('double(arr) should return a new array where each value in the original has been doubled.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		expect(testCase.double([1,2,3])).to.eql([2,4,6]);	
		// expect(testCase.double([-2, 0, 2])).to.equal([-4,0,4]);	
		// expect(testCase.double([2,10,100])).to.equal([4,20,200]);	
	});
});
