const express= require("express");
const crud = require("./crud.js");

const app = express();
app.use(express.json());

app.get("/users", async (req, res) => {
  try {
    const obj = {
      name: "Tayyab",
      email: "tayyab@gmail.com",
      password: "password123",
    };

    const user = await crud.insertUser(obj);
    return res.status(200).json({ success: true, data: user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
