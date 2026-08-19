const mongoose = require("mongoose");
const BlogSchema = new mongoose.Schema({
  blog: {
    type:String,
    required: true,
    min:1
  },
  blogContent: {
    type:String,
    required: true,
    min:1
  },
  author:{
    type:String,
    required:true,
    min:1
  }
});
const Blog = mongoose.model("Blog",BlogSchema);
module.exports = Blog;