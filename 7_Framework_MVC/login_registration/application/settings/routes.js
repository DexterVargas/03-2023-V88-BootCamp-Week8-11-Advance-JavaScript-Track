const Express = require("express");
const StudentsController = require(`../controllers/Students`);//name of controller(feedback) from folder controllers

const Router = Express.Router();

Router.get(["/","/login", "/register"], StudentsController.index);
Router.post(["/login", "/register"], StudentsController.index);
Router.get("/students/profile", StudentsController.profile);
Router.get("/logoff", StudentsController.logoff);

module.exports = Router;