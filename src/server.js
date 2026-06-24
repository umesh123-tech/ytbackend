const connectDB=require("./config/database")
require ("dotenv").config()

const { configDotenv } = require("dotenv");
const app = require("./app");

connectDB()  


 
app.listen(3000,()=>{ 
console.log("server is going on 3000");

})