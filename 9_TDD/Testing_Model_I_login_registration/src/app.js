const session  = require('express-session');
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const routes = require("./application/settings/routes"); 
const app = express();
const config = require("./application/settings/config");
const port = config.PORT;

app.use(session(config.SESSION));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(routes);
app.set('view engine', 'ejs');

//static
app.use(express.static(path.join(__dirname, './application/assets')));
//view
app.set('views', path.join(__dirname, './application/views'));
//err handling
app.use((err, req, res, next) => {
	if (err) {
		res.status(404).send('<h1> There was an error. Please try again. </h1>');
	}
})

app.listen(port,(err)=>{
    if (err) {
        console.log(err);
    } else {
        // console.log(`Listening to http://localhost:${port}`);  
        console.log(`Listening to http://localhost:3001`); 
    }
});