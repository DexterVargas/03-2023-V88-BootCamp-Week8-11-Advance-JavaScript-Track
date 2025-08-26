const Express = require("express");
const FeedbackController = require(`../application/controllers/Feedback`);//name of controller(feedback) from folder controllers

const Router = Express.Router();

Router.get("/", FeedbackController.index);
Router.post("/result", FeedbackController.result);

module.exports = Router;