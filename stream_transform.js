const http = require('http');
const fs = require('fs');
const path = require('path');
const { Transform } = require('stream');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/upper') {
    const fileName = url.searchParams.get('fileName');

    if (!fileName) {
      res.writeHead(400);
      return res.end();
    }

    const filePath = path.join(process.cwd(), fileName);
    const readStream = fs.createReadStream(filePath);

    const upperCase = new Transform({
      transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
      }
    });

    readStream.on('error', () => {
      res.writeHead(400);
      res.end();
    });

    res.writeHead(200);
    readStream.pipe(upperCase).pipe(res);
    return;
  }

  res.writeHead(404);
  res.end();
});

const PORT = process.argv[2] || 3000;
server.listen(PORT, () => console.log(`Listening on ${PORT}`));