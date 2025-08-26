// const Model = require('../../system/Model');
// const View = require('../../system/View');
const Model = require('./Model');
const View = require('./View');

class Controller {
    constructor(model, view){
        this.model = model;
        this.view = view;
    }
    input(req){
        // const express = require('express');
        // const app = express();
        // const bodyParser = require('body-parser');
        // app.use(bodyParser.urlencoded({ extended: true }));
        // //return req.body;
    }
}

module.exports = new Controller(new Model(), new View());