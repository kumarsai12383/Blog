import { useState, useEffect } from "react";
import { GetBlogs } from "../api/blogApi";
import Blogcard from "../components/Blogcard";
function Home() {
 
  const [status, setStatus] = useState("idle");
  const [blogs, setBlogs] = useState([]);
  async function fetchBlogs() {
    const response = await GetBlogs();
    const blogsData = response.data;
    console.log(blogsData);
    setBlogs(blogsData);
  }
  useEffect(() => {
    fetchBlogs();
  }, [status]);
  console.log(blogs);
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Blog Posts</h1>

      <Blogcard blogs={blogs} setStatus={setStatus}/>
    </div>
  );
}
export default Home;
