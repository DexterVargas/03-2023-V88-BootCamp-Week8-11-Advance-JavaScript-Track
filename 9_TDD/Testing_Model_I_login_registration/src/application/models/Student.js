const Model = require("../../system/BaseModel");
const FormValidation = require("../../system/validation");
const config = require("../settings/config");
const bcrypt = require('bcryptjs');

class Student extends Model {
    constructor() {
        super();
    }
    process_registration(formData) {
        if (formData == null) {
            return 'error';
        }
        if (formData.password == '') {
            return 'password cannot be blank.';
        }
        const encrypted_password = bcrypt.hashSync(formData.password, 10);
        const qString = 'INSERT INTO `users` (`first_name`, `last_name`, `email`, `password`, `created_at`) VALUES (?, ?, ?, ?, ?);';
        const values = [formData.first_name, formData.last_name, formData.email, encrypted_password, config.now()];
        return new Promise((resolve, reject) => {
            this.connection.query(qString,values, (err, result) => {
                if (err) resolve(false);     
                //resolve(result);
                resolve(true);
            });
        });
    }

    get_by_email(email) {
        //unit test
        if (email == '') {
            return 'email cannot be blank.';
        }
        return new Promise((resolve, reject) => {
                const qString = "SELECT * FROM users WHERE email=?";
                this.connection.query(qString, [email], (err, result) => {
                    if (err) resolve(false); //err    
                    //resolve(result);
                    //unit test
                    if (result != '') {
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                });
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
}
module.exports = new Student