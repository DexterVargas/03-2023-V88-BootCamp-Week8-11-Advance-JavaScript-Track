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

//---------------------------------------SOCKET.IO----------------------------------
let users = [];
//AVATAR generator
function generateAvatar() {
       let randAvatar = ['🐶','🐺','🐱','🦁','🦝','🐮','🐹','🐭','🐻','🐻‍❄️','🐼','🐸','🐔']; 
       let rand = Math.floor(Math.random()*randAvatar.length);  
       return randAvatar[rand];
}

io.on('connection', function (socket) {
    //trigger every time a new user connects
    socket.on('connect', () => {
        console.log('New user connected, Socket ID: ', socket.id);
    });

    //new User connected
    socket.on('newUser', (user) => {
        //just a server logs
        console.log('Socket ID: ' + socket.id, 'set name : ' + user);
        //adding user to user[] array
        users.push({
                id: socket.id, 
                name: user,
                mouseTop:0,
                mouseLeft: 0,
                elemTop:0,
                elemLeft:0,
                elem: `<p class="online">${user}</p>`,
                elemMouse: `<span class="myMouse" socket_ID="${socket.id}">${generateAvatar()}${user}</span>`});

        //emit to all to update list of online users
        io.emit('onlineUser', users);
    });

    //Update Mouse position of users
    socket.on('updateMousePos', (data) => {
        socket.broadcast.emit('otherMousePos', data);
    });

    //Add shapes created by users
    socket.on('addShape', (data) => {
        socket.broadcast.emit('otherAddShape', data);
    });
    
    //A user click the Reset button to reset the canvas
    socket.on('resetCanvas', () => {
        socket.broadcast.emit('resetAllCanvas');
    });
});
