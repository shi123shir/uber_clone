const http = require('http');
const app = require('./app');

let server = http.createServer(app);

let port = process.env.PORT || 4000;

server.listen(port,()=> console.log(`server is running on port ${port}`));

