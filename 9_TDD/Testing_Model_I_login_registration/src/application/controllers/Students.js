const session = require("express-session");
const Controller = require("../../system/BaseController");
const Student = require(`../models/Student`);

class Students extends Controller {
    constructor(){
        super();
    }
     index = async(req,res) => {

        if (req.url == '/login') {
            this.resetErrMsg(req);
            if (req.session.authorized) {
                return res.redirect('/students/profile');
            }
            //validate form
            const validResult = Student.validate_signin_form(req.body);
            //console.log('VALIDATION LOGIN RESULT: ' ,validResult);
            //get user details from database
            const userExist = await Student.get_by_email(req.body.login_email);
            //console.log('LOGIN: USER EXIST: ', userExist);

            if (validResult.length != 0) {
                req.session.loginErrs = validResult;
                return res.redirect('/');
            } else if (userExist == '') {
                req.session.loginErrs = ['Invalid credentials. Please try again.'];
                return res.redirect('/');
            } else {
                /**
                 * compare password input field to the database if match
                 * if unmatch password, redirecto to singin page and display error message
                 * owner: dexter
                 */ 
                const checkUser = Student.validate_signin_match(userExist, req.body.login_password);
                if (checkUser == "success") {
                    this.resetErrMsg(req);
                    //record user to session then redirect to profile page
                    req.session.user_data = userExist;
                    req.session.authorized = true;
                    return res.redirect('/students/profile');

                } else {
                    req.session.loginErrs = ['Invalid credentials. Please try again.'];
                    return res.redirect('/');
                }
            }
        } else if (req.url == '/register') {
            this.resetErrMsg(req);
            if (req.session.authorized) {
                return res.redirect('/students/profile');
            }
            //check form inputs
            const validResultReg = Student.validate_registration_form(req.body);
            //console.log('VALIDATION REG RESULT: ' ,validResultReg);
            //check email existence
            const userRegExist = await Student.get_by_email(req.body.email);
            //console.log('REG: USER EXIST!! ', userExist);
            if (validResultReg.length != 0) {
                req.session.regErrs = validResultReg;
                return res.redirect('/');
            } else if (userRegExist != '') {
                req.session.regErrs = ['Email already exist. Use different email address.'];
                return res.redirect('/');
            } else {
                //invoke User Model method process_registration() to create user and insert it to database
                await Student.process_registration(req.body);
                req.session.regSuccess = ['New user successfully created!'];
                return res.redirect('/');
            }
        } else {
            if (req.session.authorized) {
                return res.redirect('/students/profile');
            } else {
                res.render('index', {loginErrs: req.session.loginErrs, regErrs: req.session.regErrs, regOks: req.session.regSuccess});
            }
        }
        
    }
    profile(req,res) {
        if (!req.session.authorized) {
            return res.redirect('/');
        } else {
            res.render('profile', {data: req.session.user_data});
        }
    }
    resetErrMsg(req) {
        req.session.loginErrs = null;
        req.session.regErrs = null;
        req.session.regSuccess = null;
    }
    logoff(req, res) {
        req.session.destroy();
        console.log('Session destroyed!');
        res.redirect('/');
    }
}
module.exports = new Students