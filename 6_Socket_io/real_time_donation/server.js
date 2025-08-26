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
let total_donation=0;
let users = [];

io.on('connection', function (socket) {
    console.log('new user ', socket.id); 
    //add user to list
    users.push({user: 'User-'+socket.id});
    //send msg to all client
    io.emit('online_user', users);
    //when client donate
    socket.on('donate', function (data) {     //emit from client                              
        total_donation+=10;
        io.emit('thanks_donate_message',{ donate: total_donation, msg:`Thank you for donating $10 User-${data.id}`}); 
    });
    //when client redeem
    socket.on('redeem', function (data) {     //emit from client                              
        total_donation-=10;
        io.emit('thanks_redeem_message', { donate: total_donation, msg:`User-${data.id} Redeemed $10, Glad to be of assistance.`});   
    });
    
    connected_counter+=1;
    console.log('Total connected users: ', connected_counter);
});
