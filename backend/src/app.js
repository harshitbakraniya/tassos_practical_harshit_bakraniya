const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const cors = require("cors");

require("dotenv").config();
app.use(express.json());
app.use(cors());

//routes
app.get("/", (req, res) => {
  res.json({
    message: "Hello from server",
  });
});


app.use("/api/auth", authRoutes);

app.get("/employee", authMiddleware, (req, res) => {
    res.send("Employee Login")
})


module.exports = app;
