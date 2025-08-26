const session = require('express-session');
const express = require('express');
const port = 8000;
const app = express();

app.use(express.static(__dirname + '/static'));
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');
app.use(session({
    secret: 'keyboardkitteh',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
}));

app.get('/', (req, res) => {
    if (!req.session.counter) {
        req.session.counter = 1;
    } else if (req.session.repeat) {
        req.session.repeat = false;
    } else {
        req.session.counter += 1;
    }
    res.render('index', { visit: req.session.counter });
});
app.post('/reset', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});
app.post('/repeat', (req, res) => {
    req.session.repeat = true;
    res.redirect('/');
});
app.listen(port, () => {
    console.log('Listening to port ', port);
});