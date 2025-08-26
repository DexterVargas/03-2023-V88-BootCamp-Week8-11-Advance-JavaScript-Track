const Express = require("express");
const CarsController = require(`../application/controllers/Cars`);//name of controller(feedback) from folder controllers

const Router = Express.Router();

Router.get("/", CarsController.index);
Router.post("/reset", CarsController.index);

module.exports = Router;