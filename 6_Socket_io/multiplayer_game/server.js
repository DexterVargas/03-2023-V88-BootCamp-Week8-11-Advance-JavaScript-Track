const express = require('express');
const session = require('express-session');
const path = require('path');
const port = 8888;
const app = express();

app.use(session({
    secret: 'street',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
  }));
app.use(express.static(path.join(__dirname, "./static")));

app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index');    
});

const server = app.listen(port);
const io = require('socket.io')(server);
const TICK_RATE = 30;
let users = [];
let history = [];
let randAvatar = ['🐶','🐺','🐱','🦁','🦝','🐮','🐹','🐭','🐻','🐻‍❄️','🐼','🐸','🐔'];
let inbattlePlayers = [];
io.on('connection', function (socket) {
    let rand = Math.floor(Math.random()*randAvatar.length);    
    console.log('New user connected ', socket.id);
        //set who will be player 1 and player 2//add new user to match
    if (inbattlePlayers.length == 0) {
        let player1 = {
            avatar: randAvatar[rand],
            role: 'player1',
            top: 185,
            left: 100,
            health: 100,
            id: socket.id,
            action: 'stance',
            el: `<div id="player1" class="stance"></div><div id="healthbar1">${randAvatar[rand]} : ${socket.id}</div>`
        };
        inbattlePlayers.push(player1);
        socket.emit('newplayer', player1);
        console.log('Player 1 is ', socket.id);
    } else {
        let player2 = {
            avatar: randAvatar[rand],
            role: 'player2',
            top: 185,
            left: 650,
            health: 100,
            id: socket.id,
            action: 'stance',
            el: `<div id="player2" class="stance"></div><div id="healthbar2">${randAvatar[rand]} : ${socket.id}</div>`
        };
        inbattlePlayers.push(player2);
        io.emit('addplayer',inbattlePlayers);
        console.log('Player 2 is ', socket.id);
    }

    socket.on('start',function () {
        //io.emit('startBattle', inbattlePlayers);
        io.emit('startBattle');
    });
    console.log(inbattlePlayers);
    socket.on('myPos', function (data) {
        socket.broadcast.emit('OpponentPosUpdate', data);
    });

    // //new user

    // //someone chat socket.emit('chat'
    // socket.on('chat', function (data) {     //emit from client    
    //     history.push({log: `<p class = "chat"><span class="user_holder">${session[socket.id].avatar}${data.user}:</span><span class="user_chat">${data.chatBox}</span></p>`});                      
    //     io.emit('updateLog',{all_history: history}); 
    // }); 
    // //when someone disconnect or lost connection
    // socket.on('disconnect', function () {
    //     for (let i = 0; i < users.length; i++) {
    //         if (users[i].id == socket.id) {
    //             history.push({log: `<p class = "left"> ${users[i].avatar}<span  class="user_holder"> ${users[i].user} </span> left. </p>`});
    //             console.log(users[i].id ,'    ',  socket.id);
    //             users.splice(i,1)
    //         }           
    //     }
    //     socket.broadcast.emit('updateAll', {current_user: users, all_history: history});
    // });


});


