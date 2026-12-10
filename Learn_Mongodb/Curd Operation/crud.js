const db = require("./db.js");

async function insertUser(parameters) {
  const database = await db.connectDB();
  const newUser = {
    name: parameters.name,
    email: parameters.email,
    password: parameters.password,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  async function oldUser() {
     const oldUser = {
       name: "Tayyab",
       email: "tayyab@gmail.com",
       password: "password123",
       createdAt: "Today",
       updatedAt: "Today",
     };
    database.collection("Users2").insertMany([oldUser]);
  }
  const result = await database.collection("Users").insertOne(newUser);
  for (let i = 0; i < 500; i++) {
    oldUser();
  }


  return {
    _id: result
  };
}

module.exports = { insertUser };
