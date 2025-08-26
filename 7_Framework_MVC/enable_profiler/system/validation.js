class Validation {
    constructor() {
        this.errMessage = [];
    }
    isRequired(value, field) {
        if (value == '') {
           this.errMessage.push(`${field} cannot be blank.`);
        }
        return this;
    }
    isBetween(len, min, max, field) {
        if (len < min || len > max) {
            this.errMessage.push(`${field} field must be between ${min} and ${max} characters.`);
        } 
        return this;
    }
    isEmailValid(email) {
        const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (!reg.test(email)) {
            this.errMessage.push(`Email must have a valid email format. ex: sample@email.com`);
        }
        return this;
    }
    isPasswordSecure(password) {
        const reg = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
        if (!reg.test(password)) {
            this.errMessage.push('Your password must include a lowercase letter, an uppercase letter, a special character, and a number');
        }
        return this;
    };
    isPasswordConfirm(password, confrim) {
        if (password !== confrim) {
            this.errMessage.push(`Password does not match.`);
        }
        return this;
    }
    displayErrors() {
        return this.errMessage;
    }

}

module.exports = new Validation;