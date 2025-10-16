const mongoose = require('mongoose');
const {config} = require("../config/secret")


main().catch(err => console.log(err));

async function main() {
mongoose.connect(config.dbConnection)
  .then(() => {
    console.log('MongoDB connected');
    console.log('Database name:', mongoose.connection.name); 
  })
  .catch(err => console.error('MongoDB connection error:', err));
}