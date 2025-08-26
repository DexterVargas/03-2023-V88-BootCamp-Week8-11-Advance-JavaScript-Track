const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'db',
    user: 'root',
    password: 'password',
    database: 'mvc_user'
});


connection.connect((err) => { 
    if(err) {
        let limit = 1;
        function connectDB(limit){
            if(limit <= 10) {
                setTimeout(function(){
                    console.log("Reconnecting... Attempt #" + limit);
                    connectDB(limit+1);
                }, 1500);
            } else {
                throw err;		            
            }
        }
    } else {
        console.log('Connected to database!');
    }
});


module.exports = connection;