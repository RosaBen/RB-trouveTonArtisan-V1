import http from "node:http";

const PORT = 8000;

const server = http.createServer((req, res) => {
  res.end("hello");
});

server.listen(PORT, () => console.log(`server running: ${PORT}`));