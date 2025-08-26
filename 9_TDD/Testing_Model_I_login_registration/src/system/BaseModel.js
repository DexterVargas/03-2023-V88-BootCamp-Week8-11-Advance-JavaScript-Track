const FormValidation        = require("./validation");
const bcrypt                = require('bcryptjs');
const con  		            = require('../application/settings/database.js');


class Model {
    constructor(){
        this.connection = con;
    }

    select_by_id_from_table(table, id){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table} WHERE id = ?`;
            con.query(qString, [id], (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }

    select_from_table(table){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table} LIMIT 3`;
            con.query(qString, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }

    execute_query_data_value(qString,value){ //()`SELECT * FROM cars WHERE id = ?`,[6])
        return new Promise((resolve, reject) => {
            con.query(qString,value, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }
}

module.exports = Model
