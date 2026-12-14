import http from "node:http";
import { threeCrafstmen } from "./DB/data";

const PORT = 8000;

// const animal = {
//   type: "cattle",
//   name: "Yak Nicholson"
// };
// console.log(JSON.stringify(animal));

const server = http.createServer((req, res) => {
  // res.write("this is some data \n");
  // res.write("this is some more data \n");
  // if (req.url === "/api" && req.method === "GET") {
  //   res.end("good");
  // } else {
  //   res.end("incorrect");
  // }
  console.log(req.url);
  res.end("hello", 'utf8', () => console.log("response end"));
});




server.listen(PORT, () => console.log(`server running: ${PORT}`));