const chai                  = require('chai');
const expect                = chai.expect;
const UserModel             = require('../models/Student');

describe("User Login Model", function(){
    it("Given a valid input, it should return true if we successfully logged in", async function(){
        let params      = {login_email: "fake@email.com"};
        let result      = await UserModel.get_by_email(params.login_email);
        expect(result).to.equal(true);
    });

    it("Given an invalid input, it should return false ('Invalid credentials. Please try again.' if no user exist.)", async function(){
        let params      = {login_email: "noUser@email.com"};
        let result      = await UserModel.get_by_email(params.login_email);
        expect(result).to.equal(false);
    });

    it("Given blank email input, it should return 'email cannot be blank.'", async function(){
        let params      = {login_email: ''};
        let result      = await UserModel.get_by_email(params.login_email);
        expect(result).to.equal('email cannot be blank.');
    });

});