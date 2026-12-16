import http from "node:http";
import { getData } from "./DB/data.js";
import { sendResponse, getDataByPathParams } from "./Utils/utils.js";

const PORT = 8000;


const server = http.createServer(async (req, res) => {

  const crafstmen = await getData();

  if (req.url === "/api" && req.method === "GET") {
    sendResponse(res, 200, crafstmen);
  } else if (req.url.startsWith("/api/ville") && req.method === "GET") {
    const ville = req.url.split('/').pop();
    const filteredData = getDataByPathParams(destinations, 'ville', ville);
    sendJSONResponse(res, 200, filteredData);
    sendResponse(res, 200, filteredData);
  } else if (req.url.startsWith("/api/country") && req.method === "GET") {
    const pays = req.url.split('/').pop();
    const filteredData = getDataByPathParams(destinations, 'pays', pays);
    sendJSONResponse(res, 200, filteredData);
    sendResponse(res, 200, filteredData);
  }
  else {
    sendResponse(res, 404, { error: "not found", message: "The requested route does not exist" });

  }
});




server.listen(PORT, () => console.log(`server running: ${PORT}`));