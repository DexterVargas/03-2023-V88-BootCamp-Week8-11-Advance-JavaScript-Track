const express = require('express');
const session = require('express-session');
const path = require('path');
const bodyParser = require('body-parser');
const port = 8000;
const app = express();

app.use(session({
    secret: 'keyboardkitteh',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
}));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "./static")));
app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');

let obj = {
    counter: 10,
    customer: ''
};
app.get('/', (req, res) => {
    // if (req.session.counter) obj.counter = req.session.counter
    // if (req.session.formdata) obj.customer = req.session.formdata

    res.render('index', { free_count: obj.counter, customer: obj.customer });
    obj.customer = ''
});
app.post('/claim', (req, res) => {
    if (req.session.counter) {
        req.session.counter -= 1;
        obj.counter = req.session.counter;
    } else {
        req.session.counter = obj.counter - 1
        obj.counter = req.session.counter;
    }
    console.log(req.body);
    obj.customer = req.body.name;
    res.redirect('/');
});
app.post('/reset', (req, res) => {
    req.session.destroy();
    obj.counter = 10;
    res.redirect('/');
});
app.listen(port, () => {
    console.log('Listening to port ', port);
});