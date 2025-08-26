const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("9. Swap array", () => {
	it('swapTowardCenter(arr), Given array, swap first and last, second and second-to-last, third and third-to- last, etc. Have the function return this swapped array.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		// expect(testCase.swapTowardCenter([true,42,"Ada",2,"pizza"])).to.equal(["pizza",2,"Ada",42,true]);	
		expect(testCase.swapTowardCenter([1,2,3,4,5,6])).to.eql([6,5,4,3,2,1]);		
		// expect(testCase.swapTowardCenter(["hi", "coding", "dojo", "fans"])).to.equal(["fans","dojo","coding","hi"]);		
	});
});
