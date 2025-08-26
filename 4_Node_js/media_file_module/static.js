const staticLoad = (function (request, response){
    let url_req = request.url;
    let slash = 0;
    let file_type_index;

    for (let i = url_req.length; i >0 ; i--) {
        if (url_req[i] =='.') {
            file_type_index = i;
        }
        if (url_req[i] =='/') {
            if (slash==0) {
                slash = i;
            }
        }         
    }
    let file = '';
    let file_path = '';
    let file_type = '';
    for (let i = 0; i < url_req.length; i++) {
        if (i>slash) {
            file+=url_req[i];
        }
        if (i<=slash) {
            file_path+=url_req[i];
        }
        if (i>file_type_index) {
            file_type+=url_req[i];
        }
    }
    const fs = require('fs');
    if (file_type == 'css') {
        let read_type = 'text/css';
        fs.readFile('.'+file_path+file, 'utf8',readFiles(read_type));
    } else if (file_type == 'jpg' || file_type == 'png' || file_type == 'gif' || file_type == 'ico') {
        let read_type = 'text/jpg';
        fs.readFile('.'+file_path+file,readFiles(read_type));
    } else if((file) && !(file_type)) {
        let read_type = 'text/html';
        fs.readFile('views'+file_path+file+'.html', 'utf8', readFiles(read_type));
    } else {
        return response.end('File does not exist!');
    }
    function readFiles(read_type) {
        return function (errors, contents){
            if (errors){
                return response.end('File does not exist!');
            }
            response.writeHead(200, {'Content-Type': read_type});
            response.write(contents);
            response.end();
        }
    }
});

module.exports = staticLoad