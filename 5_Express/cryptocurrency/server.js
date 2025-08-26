const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const app = express();
const port = 8000;
app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static( __dirname + "/static" ));
app.use(session({
    secret: 'crypt',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
}));

app.set("views", __dirname + "/views");
app.set("view engine", "ejs");
app.get("/", function(req, res) {
    res.render("index");
});

const axios = require('axios');
let dataHolder = '';
let c_page = null;
let e_start_page = null;
let e_end_page = null;
let p_start_page = null;
let p_end_page = null;
//default load
app.get('/default', async function(req, res){
    c_page = 1;
    let url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1`;
    console.log(url);
    await axios.get(url)
    .then(data => {
        //console.log(data);
        dataHolder = '';
        for (let i = 0; i < 10; i++) {//data.data.length
            console.log(data.data[i].name);
            dataHolder += '<p>' + data.data[i].name + '</p>';
        }
        res.json(dataHolder);
    })
    .catch(error => {
        console.log(error);
        res.json(error);
    })
});
app.get('/currency', async function(req, res){
    e_start_page = null
    e_end_page = null
    p_start_page = null
    p_end_page = null;
    if (c_page!=null) {
        c_page +=1;
    } else {
        c_page =1;
    }
    let url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${c_page}`;
    console.log(url, c_page);
    await axios.get(url)
    .then(data => {
        //console.log(data);
        dataHolder = '';
        for (let i = 0; i < 10; i++) {//data.data.length
            console.log(data.data[i].name);
            dataHolder += '<p>' + data.data[i].name + '</p>';
        }
        res.json(dataHolder);
        //console.log(res(dataHolder));
    })
    .catch(error => {
        console.log(error);
        res.json(error);
    })
});
app.get('/exchanges', async function(req, res){
    c_page = null
    p_start_page = null
    p_end_page = null;
    if (e_start_page!=null) {
        e_start_page = e_end_page;
        e_end_page+=10;
    } else {
        e_start_page = 0;
        e_end_page=10;
    }
    //top 100 https://api.coingecko.com/api/v3/exchanges?per_page=100
    let url = `https://api.coingecko.com/api/v3/exchanges?per_page=${e_end_page}`;
    console.log(url, e_end_page);
    await axios.get(url)
    .then(data => {
        //console.log(data);
        dataHolder = '';
        for (let i = e_start_page; i < e_end_page; i++) {
            console.log(data.data[i].name);
            dataHolder += '<p>' + data.data[i].name + '</p>';
        }
        res.json(dataHolder);
    })
    .catch(error => {
        console.log(error);
        res.json(error);
    })
});
app.get('/platforms',async function(req, res){
    c_page = null
    e_start_page = null
    e_end_page = null;
    if (p_start_page!=null) {
        p_start_page = p_end_page;
        p_end_page+=10;
    } else {
        p_start_page = 0;
        p_end_page=10;
    }
    let url = 'https://api.coingecko.com/api/v3/asset_platforms';
    console.log(url, p_start_page);
    await axios.get(url)
    .then(data => {
        //console.log(data);
        dataHolder = '';
        for (let i = p_start_page; i < p_end_page; i++) {
            console.log(data.data[i].name);
            dataHolder += '<p>' + data.data[i].name + '</p>';
        }
        res.json(dataHolder);
    })
    .catch(error => {
        console.log(error);
        res.json(error);
    })
});
app.listen(port, function(){
    console.log("Listening on port: " , port);
});