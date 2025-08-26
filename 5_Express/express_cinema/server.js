const express = require("express");
const app = express();
const port = 8000;
app.get('/', function(request, response) {
	response.end();
	//response.redirect('index.html')
});

app.use(express.static(__dirname + "/static"));
console.log(__dirname);

app.listen(port, function() {
  console.log("listening on port " + port);
});