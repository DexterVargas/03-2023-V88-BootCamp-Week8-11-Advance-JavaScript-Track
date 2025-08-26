const express = require("express");
const app = express();
const port = 8000;

app.get('/', function (request, response) {
	response.end();
	//response.redirect('index.html')
});
app.use(express.static(__dirname + "/static"));
//console.log(__dirname);

app.set('views', __dirname + '/views');
//console.log(__dirname+ '/views');
app.set('view engine', 'ejs');

app.get("/awards", function (request, response) {
	response.render('awards');
});

const award_detail = [
	{
		title: 'Web Fundamentals',
		date: '2023/1/23',
		awarded_by: 'Mr Lenard',
		tech_stack: ['HTML', 'CSS', 'LESS', 'BootStrap', 'jQuery', 'MySQL', 'GIT & GitHub'],
		img_ext: 'web'
	},
	{
		title: 'Learn PHP Track',
		date: '2023/2/16',
		awarded_by: 'Miss Karen',
		tech_stack: ['PHP', 'OOP', 'CodeIgniter', 'AJAX', 'ORM', 'Cloud Deployment'],
		img_ext: 'php'
	},
	{
		title: 'Advance JavaScript Track',
		date: '2023/3/23',
		awarded_by: 'Miss Karen',
		tech_stack: ['JavaScript', 'Node.JS', 'Express'],
		img_ext: 'js'
	}];

app.get("/web_exam", function (request, response) {
	response.render('details', { award: award_detail[0] });
});
app.get("/php_exam", function (request, response) {
	response.render('details', { award: award_detail[1] });
});
app.get("/js_exam", function (request, response) {
	response.render('details', { award: award_detail[2] });
});
app.get("/movies/new", function (request, response) {
	response.render('movies/new');
});
app.listen(port, function () {
	console.log("listening on port " + port);
});