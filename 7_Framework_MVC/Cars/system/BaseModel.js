const mysql = require('mysql2');
const config = require("./config");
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

    fetch_data_value(query,value){ //()`SELECT * FROM cars WHERE id = ?`,[6])
        return new Promise((resolve, reject) => {
            con.query(query,value, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
        })
    }
}

module.exports = Model
