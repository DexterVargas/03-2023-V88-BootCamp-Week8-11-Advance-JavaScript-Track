const express = require('express');
const path = require('path');
const port = 8000;
const app = express();
app.use(express.static(path.join(__dirname, "./static")));
app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');

const server = app.listen(port);
const io = require('socket.io')(server);
let counter = 0;
app.get('/', (req, res) => {
    res.render('index');    
});

io.on('connection', function (socket) {
    counter+=1;
    console.log(socket.id); 
    socket.on('posting_form', function (data) { 
        //console.log(data)
        socket.emit('updated_message', { msg: `<p> You emitted the followig values to the server: { 'name': '${data.name}', 'course_title': '${data.course_title}', 'score': '${data.score}', 'reason': '${data.reason}' } </p>` }); 
        socket.emit('id_number', { msg: `<p> Random generated id number is ${Math.floor(Math.random() *1001)} </p>`}); 
      ; 
    });
    console.log(counter);
});
