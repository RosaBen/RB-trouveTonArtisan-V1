import http from "node:http";
import { getData } from "./DB/data.js";
import { sendResponse } from "./Utils/sendresponse.js";

const PORT = 8000;


const server = http.createServer(async (req, res) => {

  const crafstmen = await getData();

  if (req.url === "/api" && req.method === "GET") {
    sendResponse(res, 200, crafstmen);
  } else if (req.url.startsWith("/api/ville") && req.method === "GET") {
    const ville = req.url.split('/').pop();
    const filterData = crafstmen.filter(city => {
      return city.ville.toLowerCase() === ville.toLowerCase();
    });
    sendResponse(res, 200, filterData);
  }
  else {
    sendResponse(res, 404, { error: "not found", message: "The requested route does not exist" });

  }
});




server.listen(PORT, () => console.log(`server running: ${PORT}`));