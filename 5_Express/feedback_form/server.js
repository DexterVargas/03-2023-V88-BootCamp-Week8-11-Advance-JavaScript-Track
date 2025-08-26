const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const port = 8000;
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "./static")));
app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index');    
});
app.post('/result', (req, res) => {
    console.log(req.body);
    res.render('result',{userData: req.body }); 
}); 
app.listen(port,()=>{
    console.log('Listening to port ', port);
});