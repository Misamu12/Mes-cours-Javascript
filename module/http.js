const http = require('http');
const requestListener = function(req, res) {
  res.writeHead(200);
  res.end('Hello, World!');
}
const PORT = 8080;
const server = http.createServer(requestListener);
console.log('Ecoute le serveur sur le port: '+ PORT);
server.listen(PORT);