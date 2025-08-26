let startTiming,host,status,httpRequestTimeout,
reqPath,reqMethod,fullURL,resHeader,bodyParser,sessionID,routes,response;
let queries = [];

class EnableProfiler {
    constructor(){
    }
    addQuery(obj) {
        queries.push(obj);
    }
    resetAll() {
        startTiming,host,status,httpRequestTimeout,
        reqPath,reqMethod,fullURL,resHeader,bodyParser,sessionID,routes,response;
        queries = [];
    }

    startProfiler(req, res, next) {
        console.log('Profiler loading....');
        startTiming = performance.now();
        host = req.headers.host; 
        status = res.statusCode;    
        reqPath = req.path;
        reqMethod = req.method;
        fullURL = `${req.headers.host}${req.path}`;
        resHeader = res.req['headers'];
        bodyParser = req.body;
        sessionID = req.sessionID;
        routes = req.route; 
        response = res.req.rawHeaders;      
        //console.log(res);
        next();
    }
    endProfiler(res){
        console.log(queries);
        const endTiming = performance.now();
        httpRequestTimeout = `${endTiming - startTiming}ms`;

        console.log('Profiler ended....');
        
        return this.appender(res);
    }

    appender(res) {
        const sendResponse = res.send;
        const message = `
        <fieldset class="profiler">
			${JSON.stringify(response)}
			<legend><h5>RESPONSE</h5></legend>
		</fieldset>
		<fieldset class="profiler">
			<p><span class="titles">HOST</span><span>${host}</span></p>
			<p><span class="titles">REQUEST ROUTE</span><span>${reqPath}</span></p>
			<p><span class="titles">FULL URL</span><span>${fullURL}</span></p>
			<p><span class="titles">METHOD</span><span>${reqMethod}</span></p>
			<p><span class="titles">STATUS CODE</span><span>${status}</span></p>
            <p><span class="titles">EXECUTION TIMING</span><span>${httpRequestTimeout}</span></p>
			<legend><h5>URI STRING</h5></legend>
		</fieldset>
		<fieldset class="profiler">
            ${JSON.stringify(bodyParser)}
			<legend><h5>BODY</h5></legend>
		</fieldset>
		<fieldset class="profiler">
			<table>
				<tr>
					<th>NUMBER</th>
					<th>TIME</th>
					<th>QUERY</th>
				</tr>
				<tr>
					<td>1</td>
					<td>${queries.length > 0?queries[0].time : ''}ms</td>
					<td>${queries.length > 0?queries[0].queryStr : ''}</td>
				</tr>
			</table>
			<legend><h5>QUERIES</h5></legend>
		</fieldset>
		<fieldset class="profiler">
            ${JSON.stringify(resHeader)}
			<legend><h5>Headers</h5></legend>
		</fieldset>
        <fieldset class="profiler">
            
            <p><span class="titles">SESSION ID</span><span>${sessionID}</span></p>
            <p><span class="titles">ROUTE</span><span>${JSON.stringify(routes)}</span></p>
            <legend><h5>ROUTE and SESSIONS</h5></legend>
        </fieldset>
        `;
        res.send = (body) => {
            body += message;
            sendResponse.call(res, body);
        }
        this.resetAll();
    }
}

module.exports = new EnableProfiler








        // this.httpRequestTimeout = endTiming - startTiming;
        // console.log(
        // this.host,
        // this.status,
        // this.httpRequestTimeout,
        // this.reqPath,
        // this.reqMethod,
        // this.fullURL,
        // this.actionTarget,
        // this.resHeader,
        // this.bodyParser,
        // this.sessionID,
        // this.activeStores,
        // this.queries);