const express = require('express');
const path = require('path');
const port = 8888;
const app = express();
app.use(express.static(path.join(__dirname, "./static")));
app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index');    
});

const server = app.listen(port);
const io = require('socket.io')(server);
let connected_counter = 0;
let current_color = '#ffffff';
io.on('connection', function (socket) {
    connected_counter+=1;
    console.log(socket.id); 
    socket.on('color', (data) => {
        if (data.color == 'light') {
            current_color = '#ffffff';
            io.emit('updateColor', current_color);
        } else if (data.color == 'dark') {
            current_color = '#000000';
            io.emit('updateColor', current_color);
        } else {
            const rgb = ['a','b','c','d','e','f','0','1','2','3','4','5','6','7','8','9'];
            let color = '#'
                for (let i = 0; i < 6; i++) {
                    let x = Math.floor((Math.random()*16));
                    color += rgb[x]; 
                }
            current_color = color;
            io.emit('updateColor', current_color);
        } 
    });
    io.emit('updateColor', current_color);
    console.log(connected_counter);
});
