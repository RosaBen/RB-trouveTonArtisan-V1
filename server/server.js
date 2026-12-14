import http from "node:http";
import { getData } from "./DB/data.js";

const PORT = 8000;


const server = http.createServer(async (req, res) => {

  const crafstmen = await getData();

  if (req.url === "/api" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(crafstmen));
  } else if (req.url.startsWith("/api/ville") && req.method === "GET") {
    const ville = req.url.split('/').pop();
    const filterData = crafstmen.filter(city => {
      return city.ville.toLowerCase() === ville.toLowerCase();
    });
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(filterData));
  }
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "not found", message: "The requested route does not exist" }));

  }
});




server.listen(PORT, () => console.log(`server running: ${PORT}`));