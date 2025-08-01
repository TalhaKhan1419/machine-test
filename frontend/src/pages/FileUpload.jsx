import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function FileUpload() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    console.log("Selected File:", e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // 👈 backend me multer.single("file") ke naam se match hona chahiye

    try {
      const res = await axios.post("http://localhost:3000/api/admin/upload-csv", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // agar admin ke liye protected route hai
        },
      });

      toast.success(res.data.msg || "File uploaded successfully!");
      setFile(null); // reset file after upload
    } catch (err) {
      console.error(err);
      if (err.response?.data?.msg) {
        toast.error(err.response.data.msg);
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Upload File</h2>
      <form onSubmit={handleUpload} className="space-y-4">
        <input
          type="file"
          accept=".csv, .xls, .xlsx"
          onChange={handleFileChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Upload
        </button>
      </form>
    </div>
  );
}

export default FileUpload;
