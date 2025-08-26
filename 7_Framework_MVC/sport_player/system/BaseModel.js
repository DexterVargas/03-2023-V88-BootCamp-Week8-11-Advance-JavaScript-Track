const profiler              = require("./profiler");
const con  		            = require('../application/settings/database.js');

class Model {
    constructor(){
        this.connection = con;
    }

    select_by_id_from_table(table, id){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table} WHERE id = ?`;
            const startTiming = performance.now();
            const sqlStr = this.connection.query(qString, [id], (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
            const endTiming = performance.now();
            profiler.addQuery({time: endTiming - startTiming, queryStr: sqlStr.sql});
        })
    }

    select_from_table(table){
        return new Promise((resolve, reject) => {
            let qString = `SELECT * FROM ${table}`;
            const startTiming = performance.now();
            const sqlStr = this.connection.query(qString, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
            const endTiming = performance.now();
            profiler.addQuery({time: endTiming - startTiming, queryStr: sqlStr.sql});
        })
    }

    execute_query_data_value(qString,value){ //()`SELECT * FROM cars WHERE id = ?`,[6])
        return new Promise((resolve, reject) => {
            const startTiming = performance.now();
            const sqlStr = this.connection.query(qString,value, (err, result, fields) => {
                if (err) throw err;     
                resolve(result);
            });
            const endTiming = performance.now();
            profiler.addQuery({time: endTiming - startTiming, queryStr: sqlStr.sql});
        })
    }
}

module.exports = Model
