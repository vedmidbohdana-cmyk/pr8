const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/upload') {
    const writeStream = fs.createWriteStream('upload.txt');
    req.pipe(writeStream);
    writeStream.on('finish', () => {
      res.writeHead(200);
      res.end();
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

const PORT = process.argv[2] || 3000;
server.listen(PORT, () => console.log(`Listening on ${PORT}`));