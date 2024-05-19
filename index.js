const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const videoRoutes = require("./routes/videos");

const port = process.env.port || 5051;

// Middleware
app.use(express.json());
app.use(express.static("public"));
app.use(cors());
app.use("/videos", videoRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Hello World!",
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
