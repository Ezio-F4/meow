const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript' };
const server = http.createServer((req,res) => {
  let file = req.url === '/' ? 'index.html' : req.url.split('?')[0].slice(1);
  file = path.normalize(file).replace(/^(\.\.[/\\])+/, '');
  const full = path.join(root,file);
  fs.readFile(full,(err,data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': types[path.extname(full)] || 'application/octet-stream'});
    res.end(data);
  });
});

const port = Number(process.env.PORT || 4173);
server.listen(port, '0.0.0.0', () => console.log(`Meow website running at http://localhost:${port}`));
