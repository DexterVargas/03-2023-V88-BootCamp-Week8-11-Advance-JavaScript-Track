const mysql = require('mysql2');
const config = require("./config");
// const FormValidation = require("./validation");
// const bcrypt = require('bcryptjs');

const con = mysql.createConnection(config.MYSQL);
con.connect((err) => { 
    if (err) throw err; 
    console.log('Connected to database!');
});

class Model {
    constructor(){
        this.connection = con;
    }

    select_by_id_from_table(table, id){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table} WHERE id = ?`;
            this.connection.query(qString, [id], (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }

    select_from_table(table){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table} LIMIT 3`;
            this.connection.query(qString, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }

    execute_query_data_value(qString,value){ //()`SELECT * FROM cars WHERE id = ?`,[6])
        return new Promise((resolve, reject) => {
            this.connection.query(qString,value, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }
    now() {
		const d = new Date();
		const date = d.toISOString().split('T')[0];
		const time = d.toTimeString().split(' ')[0];
		return `${date} ${time}`
	}
}

module.exports = Model
