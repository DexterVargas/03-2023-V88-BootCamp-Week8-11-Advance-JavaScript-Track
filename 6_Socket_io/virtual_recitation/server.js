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
let users = [];
let history = [];
let rand_avatar = ['🐶','🐺','🐱','🦁','🦝','🐮','🐹','🐭','🐻','🐻‍❄️','🐼','🐸','🐔'];
io.on('connection', function (socket) {
    //just a connection checker
    connected_counter+=1;
    console.log('New user connected, Socket ID: ' + socket.id);

    //avatar randomizer
    let rand = Math.floor(Math.random()*rand_avatar.length);
    users.push({avatar: rand_avatar[rand], user: socket.id});

    //push new user to history log
    history.push({log: `<p class = "present"> 📝Socket ID <span> ${socket.id} </span> is present. </p>`});

    //this will trigger online_user listerner and update the user and history log
    io.emit('online_user', {current_user: users, all_history: history});

    //someone raise a hand
    socket.on('raise', function (data) {     //emit from client    
        history.push({log: `<p class = "raise"> 🖐️Socket ID <span> ${data.id} </span> raised hand! </p>`});                          
        io.emit('updateLog',{all_history: history}); 
    });   
    
    //when someone disconnect or lost connection
    socket.on('disconnect', function () {
        for (let i = 0; i < users.length; i++) {
            if (users[i].user == socket.id) {
                console.log(users[i].user ,'    ',  socket.id);
                users.splice(i,1)
            }           
        }
        history.push({log: `<p class = "left"> 🎒Socket ID <span> ${socket.id} </span> left. </p>`});
        socket.broadcast.emit('updateAll', {current_user: users, all_history: history});
    });
});
