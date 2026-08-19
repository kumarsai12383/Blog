import { useState, useEffect } from "react";
import { PostBlog, UpdateBlog } from "../api/blogApi";

function InputDialog({
  openDialog,
  setOpenDialog,
  isEditing,
  setIsEditing,
  existingData,
  setExistingData,
  setStatus,
}) {
  const [formData, setFormData] = useState({
    blog: "",
    blogContent: "",
    author: "",
  });

  console.log(formData._id);
  const validation =
    formData.blog.length > 0 &&
    formData.blogContent.length > 0 &&
    formData.author.length > 0;
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
console.log(formData)
  async function handleSubmit(e) {
    e.preventDefault();
    if (isEditing) {
      const response = await UpdateBlog(existingData._id, formData);
      console.log("Updated blog:", response);
      
      setOpenDialog(false);
      setIsEditing(false);

      setStatus(existingData._id);
    } else {
      const response = await PostBlog(formData);
      console.log("Created blog:", response);
      setOpenDialog(false);
      setStatus("Created");
      setTimeout(()=>{
        setStatus("Idle")
      },1000) 
    }
    setFormData({
      blog: "",
      blogContent: "",
      author: "",
    });
  }
  function handleClose() {
    setOpenDialog(false);
    setIsEditing(false);
    setFormData({
      blog: "",
      blogContent: "",
      author: "",
    });
  }
  useEffect(() => {
    if (isEditing && existingData) {
      setFormData(existingData);
    }
  }, [isEditing, existingData]);
  return (
    <>
      {openDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-100 max-w-175 p-6 rounded-lg shadow-lg"
          >
            <div className="flex justify-end mb-4">
              <button
                type="button"
                className=" text-gray-500 hover:text-gray-700"
                onClick={() => handleClose()}
              >
                Close
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <label
                htmlFor="blog"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Blog Title
              </label>

              <input
                id="blog"
                name="blog"
                type="text"
                value={formData.blog}
                onChange={handleInputChange}
                className="border w-full border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <label
                htmlFor="blogContent"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Blog Content
              </label>
              <input
                id="blogContent"
                name="blogContent"
                type="text"
                value={formData.blogContent}
                onChange={handleInputChange}
                className="border w-full border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <label
                htmlFor="author"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Blog Author
              </label>
              <input
                id="author"
                name="author"
                type="text"
                value={formData.author}
                onChange={handleInputChange}
                className="border w-full border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end mt-4">
              <button
                disabled={!validation}
                type="submit"
                className={`bg-blue-500 text-white py-2 px-4 rounded-md  focus:outline-none focus:ring-2 focus:ring-blue-500${!validation ? " bg-gray-500 cursor-not-allowed" : "hover:bg-blue-600"}`}
              >
                {isEditing ? "Update Blog" : "Create Blog"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default InputDialog;
