const catR = require("./catRoute");


exports.routesInit = (app) => {
   app.use("/cat", catR);
}
