const express = require('express');
const session = require('express-session');
const path = require('path');
const port = 8888;
const app = express();

app.use(session({
    secret: 'keyboardkitteh',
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
let users = [];
let history = [];
let randAvatar = ['🐶','🐺','🐱','🦁','🦝','🐮','🐹','🐭','🐻','🐻‍❄️','🐼','🐸','🐔'];
let wordToGuessIt = shuffleWord();
io.on('connection', function (socket) {
    //send the word guest to all client
    io.emit('wordToGuess', {word: wordToGuessIt.shuffled});
    
    //new user
    socket.on('new_user', function (user) {
        console.log('New user connected, Socket ID: ' + socket.id, 'name : ' + user);
        //avatar randomizer, save to session the ID
        let rand = Math.floor(Math.random()*randAvatar.length);    
        session[socket.id] ={avatar: randAvatar[rand], user: user, id: socket.id}; 
        users.push(session[socket.id]);
        //push new user to history log
        history.push({log: `<p class = "online"> ${randAvatar[rand]}<span  class="user_holder"> ${user} </span> is online. </p>`});
        //this will trigger online_user listerner and update the user and history log
        io.emit('online_user', {current_user: users, all_history: history});
    })

    //someone chat socket.emit('chat', {id: socket.id, user: userName, chatBox: $('#chatbox').val()});
    socket.on('chat', function (data) {     //emit from client    
        history.push({log: `<p class = "chat"><span class="user_holder">${session[socket.id].avatar}${data.user}:</span><span class="user_chat">${data.chatBox}</span></p>`});
        //check if someone guess the word
        if (data.chatBox == wordToGuessIt.word2Guess) {
            history.push({log: `<p class = "win">🏆Winner Winner Chicken Dinner🏆!!!<span class="user_holder">${session[socket.id].avatar}${data.user}</span> guessed the word <span class="user_chat">${wordToGuessIt.word2Guess}</span>!👏👏🎉🎊</p>`});
            //clear the guess word and also to the client
            wordToGuessIt.word2Guess = '';
            io.emit('wordGuessed');
        }                          
        io.emit('updateLog',{all_history: history}); 
    });   
    socket.on('send_pm', function(data) {
        console.log(data);
        socket.broadcast.to(data.sender).emit('pmToMe', data.msg);
    });
    //when someone disconnect or lost connection
    socket.on('disconnect', function () {
        for (let i = 0; i < users.length; i++) {
            if (users[i].id == socket.id) {
                history.push({log: `<p class = "left"> ${users[i].avatar}<span  class="user_holder"> ${users[i].user} </span> left. </p>`});
                console.log(users[i].id ,'    ',  socket.id);
                users.splice(i,1)
            }           
        }
        socket.broadcast.emit('updateAll', {current_user: users, all_history: history});
    });

});
//shuffle when server start
function shuffleWord() {
    let wordList = ['Socket', 'Express', 'Script', 'Developer', 'Fundamentals'];
    let wordToGuess = wordList[Math.floor(Math.random()*wordList.length)];
    let shuffle = wordToGuess;
    for (let i = 0; i < wordToGuess.length/2; i++) {
        shuffle = replaceIndex(shuffle,Math.floor(Math.random()*wordToGuess.length), '_');
        console.log(shuffle);
    }
   return {word2Guess: wordToGuess, shuffled: shuffle};
    //random underscore
    function replaceIndex(str,index,newVal) {
        return str.substring(0,index) + newVal + str.substring(index+1)
    }
}