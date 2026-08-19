const {GetBlogs,PostBlog,UpdateBlog,DeleteBlog} = require("../controllers/blogControllers.js")
const express = require("express");
const router = express.Router()

router.get("/getBlogs",GetBlogs);
router.post("/postBlog",PostBlog);
router.put("/updateBlog/:id",UpdateBlog);
router.delete("/delete/:id",DeleteBlog)
module.exports = router;