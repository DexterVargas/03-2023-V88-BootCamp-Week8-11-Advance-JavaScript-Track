const chai = require('chai');
const expect  = chai.expect;
const basicAlgo = require('../challenges/basicAlgo');
describe("3. Kelvin wants to convert between temperature scales", () => {
	it('celciusToFahrenheit(cDegrees) returns the equivalent temperature as expressed in Fahrenheit degrees. For review, Fahrenheit = (9/5 * Celsius) + 32.', () => {
		//prepare
		let testCase = new basicAlgo();
		//compare
		// expect(testCase.celciusToFahrenheit(0)).to.equal(32);
		// expect(testCase.celciusToFahrenheit(10)).to.equal(50);
		expect(testCase.celciusToFahrenheit(100)).to.equal(212);

	});
});
