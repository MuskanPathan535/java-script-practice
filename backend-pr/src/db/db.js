const mongoose = require("mongoose");

async function connectDB(){
    await mongoose.connect("mongodb+srv://mp5927975_db_user:tUKUX90yHEI0monP@cluster0.7r0ckdv.mongodb.net/practice-backend")
    console.log("MongoDB connected")
}

module.exports = connectDB