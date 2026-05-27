const http = require('http');

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/count') {
    let bytes = 0;
    let chunks = 0;

    req.on('data', chunk => {
      bytes += chunk.length;
      chunks += 1;
    });

    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ bytes, chunks }));
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

const PORT = process.argv[2] || 3000;
server.listen(PORT, () => console.log(`Listening on ${PORT}`));