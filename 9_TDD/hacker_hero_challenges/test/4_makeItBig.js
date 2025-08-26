const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("4. Positive to 'big'", () => {
	it('makeItBig(arr) should changes all positive numbers in the array to “big”.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		// expect(testCase.makeItBig([-1,3,5,-5])).to.equal([-1,"big","big",-5]);
		expect(testCase.makeItBig([2,4,6])).to.eql(["big","big","big"]);	
		// expect(testCase.makeItBig([-4, 0, 4])).to.equal([-4,0,"big"]);

	});
});
