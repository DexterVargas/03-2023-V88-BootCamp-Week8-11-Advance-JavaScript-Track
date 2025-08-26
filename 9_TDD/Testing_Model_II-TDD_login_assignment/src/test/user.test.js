const chai                  = require('chai');
const expect                = chai.expect;
const UserModel             = require('../models/user.model');

describe('Login feature', function(){

    describe('User Model', function(){

        it('Given email and password as input, it should return user info (including password) when the email is found in the database', async function(){
            let userModel   = new UserModel();
            let params = {email: "testuser@test.com", password: "password123"};
    
            let result = await userModel.get_by_email(params.email);
            console.log(result.data[0]);
            expect(result).to.exist;
        });

        it("Given email and password as input, it should return false when email doesn't exist in database.", async function(){
            let userModel   = new UserModel();
            let params = {email: "1testuser@test.com", password: "password123"};
            let result      = await userModel.get_by_email(params.email);
            expect(result).to.equal(false);
        });

        it("Given email and password as input, it should return true when email and password is correct", async function(){
            let userModel   = new UserModel();
            let params      = {email: "testuser@test.com", password: "password123"};
            let result      = await userModel.get_by_email(params.email);
            let bol         = false;
            if (result.data[0].email == params.email && result.data[0].password == params.password) {
                bol = true;
            } 
            expect(bol).to.equal(true);
        });

        it('Given email and password as input, it should return the expected redirect_url (/success page) on success', async function(){
            let userModel   = new UserModel();
            let params      = {email: "testuser@test.com", password: "password123"};
            let result      = await userModel.get_by_email(params.email);
            expect(result.url).to.equal('/success page');
        });
        
        it('Given password as input, it should return an error message saying: Email is required, when email is missing', function(){
                let userModel   = new UserModel();
                let params      = {email: "", password: "password123"};
                let result      = userModel.validate_signin_form(params);
                expect(result).to.equal('Email is required');
        });

        it('Given email as input, it should return an error message saying: Password is required, when password is missing', function(){
            let userModel   = new UserModel();
            let params      = {email: "testuser@test.com", password: ""};
            let result      = userModel.validate_signin_form(params);
            expect(result).to.equal('Password is required');
        });

        it('Given empty input, it should return an error message saying: Email and password is required, when all fields are missing', function(){
            let userModel   = new UserModel();
            let params      = {email: "", password: ""};
            let result      = userModel.validate_signin_form(params);
            expect(result).to.equal('Email and password is required');
        });
    });
});

