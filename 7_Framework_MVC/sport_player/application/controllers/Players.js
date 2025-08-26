const Controllers = require("../../system/BaseController");
const Player = require(`../models/Player`);

class Players extends Controllers {
    constructor(){
        super();
    }
    /**
     * default load for the firsttime . 
     * will render index.ejs 
     * By default it will load the players from the database using select_from_table method from Model
     * OWNER: dexter
     */
    async index (req, res, next) {
        //--------------non ajax code
        // const result  = await Player.select_from_table('player');
        //profiler.endProfiler(res);
        //res.render('index', {data: result});

        //--------------ajax
        res.render('index');
    }
    /**
     * Search method, triggered every request search of the user. will search into the Model
     * OWNER: dexter
     */
    async searchPlayer(req, res, next) {
        //--------------non ajax code
        // const result  = await Player.process_query(req.body);
        // profiler.endProfiler(res);
        // res.render('index', {data: result});
        
        //--------------ajax
        const result  = await Player.process_query(req.body);
                
        let htmStr = `<h1>&#171;Player List&#187;</h1>`;
        if (result =='') {
            htmStr += `<h2> 🕵️‍♂️🤷‍♂️No Player Match! ⛹️🏋️🚵🤸🏌️🏄‍♂️🧗‍♂️🏃‍♂️🕺💃</h2>`;
        } else {
            /**
             * Server side - HTML render
             */
            for (const val of result) {
                htmStr += `
                <div class= "player-thumbnail-container">
                    <img src="/images/${val.image_path}" alt="players-thumbnails">
                    <p class="player-name">${val.name}, ${val.gender} </p>
                </div>    `;
            }
        }
        res.send(htmStr);
    }
}
module.exports = new Players