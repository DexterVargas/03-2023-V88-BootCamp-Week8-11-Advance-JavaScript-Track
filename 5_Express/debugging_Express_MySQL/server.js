var express = require("express");
var session = require("express-session");
var bodyParser = require("body-parser");
var app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static( __dirname + "/static" ));
app.use(session({
    secret: 'user',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
}));

/** MYSQL Connection **/
const Mysql         = require('mysql2');
var connection      = Mysql.createConnection({
    "host": "localhost",
    "user": "root",
    "password": "",
    "database": "debugging_mysql",
    "port": 3306
});
connection.connect(function(err) {
    if (err) throw err;
});

app.set("views", __dirname + "/views");
app.set("view engine", "ejs");

/**
 * -----dex:---------------above code all perfectly fine------------------
 */

/** Basic Execute Query function **/
function executeQuery(query) {
    return new Promise((resolve, reject) => {//dex 👈 await returns a promise resolve
        connection.query(query, function (err, result) {
            //console.log("STEP 2: ", result);
            resolve(result);
        });
    }); 
}
// //orgi code
// function executeQuery(query) {
//     connection.query(query, function (err, result) {
//         console.log("STEP 2: ", result);
//     }); 
// }

app.get("/", function(req, res) {
    res.render("index");
});

app.post("/login", function(req,res) {
    let email = req.body['email'];
    let password = req.body['password'];
    let get_user_query 		= Mysql.format(`
        SELECT users.id, users.first_name, users.email, users.password
        FROM users
        WHERE users.email = ? AND users.password = ? LIMIT 1;`, [email, password]
    );

    /** 
     * Using callback, async/await, and promises,
     * find a way so that you can console.log
     * the result variable here instead of doing the console.log
     * in the connection.query() function.
     * Make sure after making the changes, that the res.redirect('/') still works.
    **/

    /** 
     * When you try this out now, you should see that the ordering of processes are off.
     * It reads STEP 1 first, then skips to STEP 3, then back to STEP 2. Why is that?
     * Please fix the ordering to Step 1, Step 2, & Step 3.
     * Make sure you solve this using: Callback, Async/Await, and Promises.
    **/    
    (async()=>{                  //dex: added async and await so i added IIFE, traaditional function is ok.
        console.log("STEP 1");
        const queryRes = await executeQuery(get_user_query);//👈dex: must wait for result b4 proceeding!!
        console.log("STEP 2: ", queryRes); //console.log() the result variable inside the app.post function.
        console.log("STEP 3");
    })();
                                //dex: traditional function 👇
    // async function exec() {
    //     console.log("STEP 1");
    //     const queryRes = await executeQuery(get_user_query);//👈dex: must wait for result b4 proceeding!!
    //     console.log("STEP 2: ", queryRes);
    //     console.log("STEP 3");
    // }
    // exec();

    res.redirect('/');
});

app.listen(8000, function(){
    console.log("Listening on port: 8000");
});