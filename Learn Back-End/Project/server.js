require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const TempUser = require("./models/TempUser");
const User = require("./models/User");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

mongoose
  .connect("mongodb://localhost:27017/", {})
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

// 1. Sign-up endpoint: email lekar OTP aur 5 min expiry temp-user mein save karta hai
app.post("/Sign-up", async (req, res) => {
  try {
    const email = req.body.email?.toLowerCase().trim();

    if (!email) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await TempUser.findOneAndUpdate(
      { email },
      { email, otp, expiresAt },
      { upsert: true, new: true },
    );

    console.log(
      `Email: ${email} | OTP: ${otp} | ExpiresAt: ${expiresAt.toISOString()}`,
    );

    res.status(200).json({
      message: "Otp Send Successfully to Your Email (Check Console for OTP)",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. verify-otp endpoint: OTP aur expire time check karke User collection mein verified: true ke sath save karta hai
app.post("/verify-otp", async (req, res) => {
  try {
    const email = req.body.email?.toLowerCase().trim();
    const otp = req.body.otp?.toString().trim();

    if (!email || !otp) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    const tempData = await TempUser.findOne({ email });

    if (!tempData) {
      return res
        .status(404)
        .json({ message: "Email Record Not Fount: Invalid Email" });
    }

    if (tempData.otp !== otp) {
      return res.status(400).json({ message: "OTP Incorrect" });
    }

    if (new Date() > new Date(tempData.expiresAt)) {
      return res.status(400).json({ message: "OTP Expired" });
    }

    const user = await User.findOneAndUpdate(
      { email },
      { email, verified: true },
      { upsert: true, new: true },
    );

    await TempUser.deleteOne({ _id: tempData._id });

    res.status(200).json({
      message: "OTP Verified Successfully and User Created",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
uri = process.env.URI;
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(uri);
});
