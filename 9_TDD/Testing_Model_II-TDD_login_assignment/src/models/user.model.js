const Mysql                 = require('mysql2');
const executeQuery  		= require('../config/database.js');

class UserModel {
    async get_by_email(email) {
        //unit test
        let result = false;
        if (email == '') {
            return 'email cannot be blank.';
        }
        try{
            let create_user_query  = Mysql.format("SELECT * FROM users WHERE email=?", [email]);
            
            let user_result = await executeQuery(create_user_query);
            if (user_result != '') {
                result = true;
                return {data: user_result, url: '/success page'};
            } else {
                return result;
            }
            
        }catch(err){
            console.log(err);
        };
        //return result; 
    }

    validate_signin_form(formData) {
        if (formData.email == '' && formData.password == '') {
            return 'Email and password is required';
        } else if (formData.email == '') {
            return 'Email is required';
        } else if (formData.password == '') {
            return 'Password is required';
        }
    }

}

module.exports = UserModel;
