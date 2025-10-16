const express = require('express');
const http = require('http');
const {routesInit}= require("./routes/config_routes")
const cors = require("cors"); 
require("./db/mongoConect")
const {config} = require("./config/secret")


const app = express();
app.use(cors());
app.use(express.json());

routesInit(app)

const server = http.createServer(app);

let port = config.port || "3000";
server.listen(port);
console.log("http://localhost:3000/")