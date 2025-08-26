const mysql = require('mysql2');

const connection = mysql.createConnection({
    port : 3306,
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sports_player'
});

const handleConnection = connection.connect((err, limit = 1) => { 
    if(err) {
        if(limit <= 10) {
            setTimeout(function(){
                console.log("Reconnecting... Attempt #" + limit);
                handleConnection(err, limit+1);
            }, 1500);
        } else {
            throw err;		            
        }
    } else {
        console.log('Connected to database!');
    }
});

module.exports = connection;