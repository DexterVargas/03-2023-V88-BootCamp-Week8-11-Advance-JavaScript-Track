const session  = require('express-session');
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const routes = require("./system/routes"); 
const app = express();
const config = require("./system/config");
const port = config.PORT;

app.use(session(config.SESSION));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(routes);
app.set('view engine', 'ejs');
//static
app.use(express.static(path.join(__dirname, './application/assets')));
//view
app.set('views', path.join(__dirname, './application/views'));

app.listen(port,(err)=>{
    if (err) {
        console.log(err);
    } else {
        console.log(`Listening to http://localhost:${port}`);  
    }
});