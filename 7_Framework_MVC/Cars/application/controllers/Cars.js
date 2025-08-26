const Controller = require("../../system/BaseController");

const Car = require(`../models/Car`);

class Cars extends Controller {
    constructor(){
        super();
        this.counter = 0;
    }
     index = async(req,res) => {
        if (req.url == '/reset') {
            this.counter = 0;
            return res.redirect('/');
        }
        this.counter += 1;
        if (this.counter == 10) {
            const result = await Car.select_from_table('cars');
            res.render('index', {data: result, count: this.counter});
        } else if (this.counter < 10) {
            res.render('index', {count: this.counter});
        }
    }
}
module.exports = new Cars