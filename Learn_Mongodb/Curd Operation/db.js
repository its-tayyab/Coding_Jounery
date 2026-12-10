require("dotenv").config();
const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://tayyabdeveloper165_db_user:12345678tab@cluster0.pajrjea.mongodb.net/";
const client = new MongoClient(uri);

let db;

async function connectDB() {
  try {
    if (!db) {
    const a = new Promise(() => {
     client.connect();
      db = client.db("SignUp");
       console.log("Server Conneted With DataBase");
    })

  }

  } catch (error) {
    console.log('Connection Error'+ error)
  }

  return db;
}

// module.exports = { connectDB };
connectDB()
