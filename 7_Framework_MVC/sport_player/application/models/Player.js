const Model = require("../../system/BaseModel");
class Player extends Model {
    constructor() {
        super();
    }
    /**
     * Model precess_query method. QUERY BUILDER for filtered search
     */
    async process_query(formData) {
        const baseStr = 'SELECT * FROM player WHERE';
        let qString;
        let values = [];
        let gender = [];  
        let sports = [];      
        //Saving checkbox gender 
        if (formData.gender != null) {
            gender = gender.concat(formData.gender);
        }
        //Saving Checkbox sports
        if (formData.sports != null) {
            sports = sports.concat(formData.sports);
        }
        /**
         * Player name QUERY BUILDER: 
         * if not empty search name from the database
         * if empty <> means , will search for data not equal to blank, 
         */
        if (formData.name != '') {
            qString = baseStr.concat(` name LIKE '%${formData.name}%'`);
        } else {
            qString = baseStr.concat(` name <> ?`);
            values.push(formData.name);
        }
        /**
         * Gender QUERY BUILDER: 
         * if empty or both F and M checked , will not add to query, only 1 filtered gender will be search
         */
        if (gender.length == 1) {
            qString += ` AND gender = ? `;
            values.push(gender[0]);
        }
        /**
         * Sports_ID QUERY BUILDER: 
         * if not checked , will not add to query,
         * will add sports_id in (#,#,#,#,#)
         * will generate escape method to be added to query
         */
        if (sports.length >= 1) {
            let qMark = '';
            for (let i = 0; i < sports.length; i++) {
                if (qMark == '') qMark += '?';
                else qMark += ', ?'
            }
            qString += ` AND sport_id IN (${qMark})`;
            values = values.concat(sports);
        }
        /**
         * query string and value will be pass to default method of MODEL execute_query_data_value(qString, values);
         */
        const result = await this.execute_query_data_value(qString, values);
        return result;
    } 
  
    //---------------------------------------------    VALIDATIONS    ------------------------------------------------------//
    //App has no validation


}
module.exports = new Player