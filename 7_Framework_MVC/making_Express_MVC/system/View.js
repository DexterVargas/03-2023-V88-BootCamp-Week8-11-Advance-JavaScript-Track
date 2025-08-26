class View {
    constructor() {

    }
    load(url, data){
        // const express = require('express');
        // const path = require('path');
        // const app = express();

        // app.use(express.static(path.join(__dirname, "../application/assets")));
        /**
         * getting file and file path for the mVc=Views
         */
        let slash = 0;
        //get the file from last slash, thats the name of file
        for (let i = url.length; i >0 ; i--) {
            if (url[i] =='/') {
                slash = i;
                break;
            }  
        }
        let file = '';
        let file_path = '';
        for (let i = 0 + 1; i < url.length; i++) {
            if (i>slash) {
                file+=url[i];
            }
            if (i<=slash) {
                file_path+=url[i];
            }
        }
        //will add file path of the added folder under views folder if any
        // app.set('views', path.join(__dirname, `../application/views/${file_path}`));


        // //for the mean time eto muna. since dont have yet route and controller
        // app.get(url, (req, res) => {
        //     if (data == null) {
        //         res.render(file);
        //     } else {
        //         res.render(file, data);
        //     } 
        // });
        // console.log(file);
        if (data == null) {
          console.log(file);
          return (file);
        } else {
           console.log(file, data);
           return (file, data);
        } 
    }
}

module.exports = View
