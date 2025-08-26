const Controller = require("../../system/BaseController");

class Feedback extends Controller {

    index (req,res){
        res.render('index');
    }
    result (req,res) {
        res.render('result', {userData: req.body});
    }
}
module.exports = new Feedback


