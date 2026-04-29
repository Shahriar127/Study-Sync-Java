import { useMutation } from "@tanstack/react-query";
import { FaFileUpload } from "react-icons/fa";
import api from "../Server/Axios/api";
const FileHandle = () => {
  const PostData = useMutation({
    mutationFn: (formData) =>
      api.post("/documents/upload/110011", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("file", e.target.elements.file.files[0]);
    try {
      PostData.mutate(formData);
      alert("Successful");
    } catch (e) {
      console.error(e.message);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <form onSubmit={handleSubmit}>
        <input type="file" name="file" id="file" hidden />
        <label htmlFor="file">
          <FaFileUpload />
        </label>
        <input type="submit" />
      </form>
    </div>
  );
};

export default FileHandle;
