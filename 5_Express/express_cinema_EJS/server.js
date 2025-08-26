const express = require("express");
const app = express();
const port = 8000;

app.get('/', function (request, response) {
	response.end();
	// response.redirect('index.html')
});
app.use(express.static(__dirname + "/static"));
//console.log(__dirname);

app.set('views', __dirname + '/views');
//console.log(__dirname+ '/views');
app.set('view engine', 'ejs');

app.get("/movies", function (request, response) {
	response.render('movies');
});
app.get("/theaters", function (request, response) {
	response.render('theaters');
});
app.get("/movies/new", function (request, response) {
	response.render('movies/new');
});

app.listen(port, function () {
	console.log("listening on port " + port);
});