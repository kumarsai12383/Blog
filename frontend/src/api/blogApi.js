const baseUrl = "https://blog-ryio.onrender.com/api/blog";
const GetBlogs = async () => {
  try {
    const response = await fetch(`${baseUrl}/getBlogs`);
    const data =await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
  }
};
const UpdateBlog = async (id, Updated) => {
  try {
    const response = await fetch(`${baseUrl}/updateBlog/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Updated),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
const PostBlog = async (newBlog) => {
  try {
    console.log(newBlog);
    const response = await fetch(`${baseUrl}/postBlog`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBlog),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
const DeleteBlog = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/delete/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
export { GetBlogs, UpdateBlog, PostBlog, DeleteBlog };
