/**
 * System will import modules/dependecies to the Express app
 */
const session  = require('express-session');
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
/**
 * ROUTE: HTTP routes, Controller and Profiler settings
 * CONFIG: all ports, database and session configs
 * ------------only edit this (2) two files
 */
const routes = require("./application/settings/routes"); 
const config = require("./application/settings/config");
const port = config.PORT;
/**
 * Express app wills et and use th module session, bodyparser and view engine EJS
 */
app.use(session(config.SESSION));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(routes);
app.set('view engine', 'ejs');
/**
 * Static folder: All stylesheets, images, script. etc will be inside this folder. 
 */
app.use(express.static(path.join(__dirname, './application/assets')));
/**
 * Views/Views Folder: All frontend file will be inside this folder. ex. index.ejs/user.ejs/home.ejs,etc
 */
app.set('views', path.join(__dirname, './application/views'));
/**
 * Error handling
 */
// app.use((err, req, res, next) => {
// 	if (err) {
// 		res.status(404).send('<h1> There was an error. Please try again. </h1>');
// 	}
// });
/**
 * Server port
 */
app.listen(port,(err)=>{
    if (err) {
        console.log(err);
    } else {
        console.log(`Listening to http://localhost:${port}`);  
    }
});