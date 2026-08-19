const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const BlogRouter = require("./routes/blogRoute.js");
const cors = require("cors")
const app = express();
app.use(cors())
dotenv.config();
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("mongoDb is connected");
  })
  .catch((error) => {
    console.log(error);
  });
app.use(express.json());
app.use("/api/blog", BlogRouter);
app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
