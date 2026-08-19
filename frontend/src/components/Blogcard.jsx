import { useState } from "react";
import InputDialog from "../components/inputDialog";
import { DeleteBlog } from "../api/blogApi";
function Blogcard({ blogs, setStatus }) {
  console.log("rendered");
  const [openDialog, setOpenDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [existingData, setExistingData] = useState(null);
  console.log(isEditing);
  console.log(existingData);
  async function handleDelete(id) {
    try {
      const response = await DeleteBlog(id);
      console.log("Deleted blog:", response);
      setStatus("Deleted");
      setTimeout(() => {
        setStatus("Idle");
      }, 1000);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <button
        onClick={() => {
          setOpenDialog(true);
        }}
        className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        Create Blog Post
      </button>
      {blogs.length === 0 ? (
        <p className="mt-4 text-gray-600">No blog posts available.</p>
      ) : (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-lg shadow-md p-6 mb-4"
            >
              <h2 className="text-xl font-semibold mb-2">{blog.blog}</h2>
              <p className="text-gray-700 mb-4">{blog.blogContent}</p>
              <p className="text-gray-500 text-sm">Author: {blog.author}</p>
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => {
                    setExistingData(blog);
                    setOpenDialog(true);
                    setIsEditing(true);
                  }}
                  className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    handleDelete(blog._id);
                  }}
                  className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 ml-2"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <InputDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        existingData={existingData}
        setStatus={setStatus}
      />
    </>
  );
}
export default Blogcard;
