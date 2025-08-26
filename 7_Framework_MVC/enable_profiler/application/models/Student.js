const Model = require("../../system/BaseModel");
const FormValidation = require("../../system/validation");
const bcrypt = require('bcryptjs');
const profiler = require("../../system/profiler");

class Student extends Model {
    constructor() {
        super();
    }
    process_registration(formData) {
        const encrypted_password = bcrypt.hashSync(formData.password, 10);
        const qString = 'INSERT INTO `users` (`first_name`, `last_name`, `email`, `password`, `created_at`) VALUES (?, ?, ?, ?, ?);';
        const values = [formData.first_name, formData.last_name, formData.email, encrypted_password, this.now()];
        return new Promise((resolve, reject) => {
            const startTiming = performance.now();
            const sqlStr = this.connection.query(qString,values, (err, result) => {
                if (err) throw err;     
                resolve(result);
            });
            const endTiming = performance.now();
                
            profiler.addQuery({time: endTiming - startTiming, queryStr: sqlStr.sql});
        })
    }

    get_by_email(email) {
        return new Promise((resolve, reject) => {
                const qString = "SELECT * FROM users WHERE email=?";
                const startTiming = performance.now();
                const sqlStr =  this.connection.query(qString, [email], (err, result) => {
                    if (err) throw err;     
                    resolve(result);
                });
                const endTiming = performance.now();
                
                profiler.addQuery({time: endTiming - startTiming, queryStr: sqlStr.sql});
        });
    }            
    

    //---------------------------------------------    VALIDATIONS    ------------------------------------------------------//
    validate_signin_form(formData) {
        FormValidation.errMessage = [];
        FormValidation.isRequired(formData.login_email, 'Email');
        FormValidation.isRequired(formData.login_password, 'Password');
        return FormValidation.displayErrors();
    }

    validate_signin_match(user, password) { 
            if (!user[0] || !bcrypt.compareSync(password, user[0].password)) {
                return 'Invalid credentials. Please try again.';
            } else {
                return 'success';
            }
    }

    validate_registration_form(formData) {
        FormValidation.errMessage = [];
        for (const key in formData) {
            FormValidation.isRequired(formData[key], key);
        }
        FormValidation.isBetween(formData.first_name.length, 3, 20, 'First Name');
        FormValidation.isBetween(formData.last_name.length, 3, 20, 'Last Name');
        FormValidation.isEmailValid(formData.email);
        FormValidation.isBetween(formData.password.length, 8, 30, 'password').isPasswordSecure(formData.password);
        FormValidation.isPasswordConfirm(formData.password, formData.confirm_password);

        return FormValidation.displayErrors();
    }

    //-----------------------------------------saving records to profiler ----------------------------------
}
module.exports = new Student