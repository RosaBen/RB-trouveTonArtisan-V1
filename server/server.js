import http from "node:http";
import { getData } from "./DB/data.js";

const PORT = 8000;


const server = http.createServer(async (req, res) => {

  const crafstmen = await getData();

  if (req.url === "/api" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(crafstmen));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "not found", message: "The requested route does not exist" }));

  }
});




server.listen(PORT, () => console.log(`server running: ${PORT}`));