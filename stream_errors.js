const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/missing-file') {
    const fileName = url.searchParams.get('fileName');

    if (!fileName) {
      res.writeHead(400);
      return res.end();
    }

    const filePath = path.join(process.cwd(), fileName);
    const stream = fs.createReadStream(filePath);

    stream.on('error', () => {
      res.writeHead(500);
      res.end('Internal Server Error');
    });

    stream.pipe(res);
    return;
  }

  res.writeHead(404);
  res.end();
});

const PORT = process.argv[2] || 3000;
server.listen(PORT, () => console.log(`Listening on ${PORT}`));