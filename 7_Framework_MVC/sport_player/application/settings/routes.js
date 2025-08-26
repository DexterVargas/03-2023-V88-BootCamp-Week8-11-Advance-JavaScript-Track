/*
| -------------------------------------------------------------------------
| URI ROUTING
| -------------------------------------------------------------------------
| This file lets you re-map URI requests to specific controller functions.
|
| Typically there is a one-to-one relationship between a URL string
| and its corresponding controller class/method. The segments in a
| URL normally follow this pattern:
|
|	example.com/class/method/id/
|
| In some instances, however, you may want to remap this relationship
| so that a different class/function is called than the one
| corresponding to the URL.
|
| -------------------------------------------------------------------------
|ROUTING:
| Examples:	
|   GET/POST Request: Router.get("/",Players.index);
|                            "request_path",my_controller.my_method
|   *explanation:  '/' is the url request path, Players.index: (Players is the controller name, index is method name)
| -------------------------------------------------------------------------
|ENABLE PROFILER
|Examples:	
|   GET/POST Request: Router.get("/",profiler.startProfiler, Players.index);
|   *explanation: add the profiler (profiler.startProfiler) as middleware. It MUST be set before the controller/method middleware,
|   *profiler will be set in controller file. ex. profiler.endProfiler(res); MUST be set BEFORE the res.render('index'); method.
*/
const Express = require("express");
/**
 * Import BaseController and set the App controller
 */
const Players = require('../controllers/Players');
//👆You can add up another variable for another controller
const profiler = require('../../system/profiler');
const Router = Express.Router();
/**
 * set my route URI
 */
Router.get("/", Players.index);
Router.post("/search", Players.searchPlayer);

module.exports = Router;