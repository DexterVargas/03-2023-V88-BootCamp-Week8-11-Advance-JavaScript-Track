const Express = require("express");
const StudentsController = require(`../application/controllers/Students`);//name of controller(feedback) from folder controllers
const profiler = require("./profiler");
const Router = Express.Router();

Router.get(["/","/login", "/register"],StudentsController.index);
Router.post(["/login", "/register"],profiler.startProfiler,StudentsController.index);
Router.get("/students/profile",profiler.startProfiler, StudentsController.profile);
Router.get("/logoff",profiler.startProfiler, StudentsController.logoff);



module.exports = Router;