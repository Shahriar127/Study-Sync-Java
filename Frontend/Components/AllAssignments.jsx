import {
  CheckCircleIcon,
  DocumentArrowUpIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  FaCalendarAlt,
  FaFileArchive,
  FaFilePdf,
  FaFileWord,
  FaLink,
  FaStar,
} from "react-icons/fa";
import {
  MdDelete,
  MdOutlineAssignment,
  MdOutlineKeyboardArrowRight,
  MdUpload,
} from "react-icons/md";
import { TfiAnnouncement } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";
import {
  checkSubmissionStatus,
  deleteAnnouncement,
  deleteAssignment,
  submitAssignment,
} from "../Server/Axios/api";

const AllAssignments = ({
  data,
  isAnnouncements = false,
  isTeacher = true,
  studentId,
  studentName,
}) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionType, setSubmissionType] = useState("file"); // 'file' or 'link'
  const [selectedFile, setSelectedFile] = useState(null);
  const [submissionLink, setSubmissionLink] = useState("");

  const isOverdue = data.dueDate && new Date(data.dueDate) <= new Date();
  const isOpen = data.dueDate && new Date(data.dueDate) > new Date();
  const canSubmit = !isAnnouncements && !isTeacher && isOpen;

  // Check if student has already submitted
  const { data: submissionStatus } = useQuery({
    queryKey: ["submissionStatus", data.id, studentId],
    queryFn: () => checkSubmissionStatus(data.id, studentId),
    enabled: !isAnnouncements && !isTeacher && !!studentId && !!data.id,
  });

  const hasSubmitted = submissionStatus?.hasSubmitted || false;

  const deleteMutation = useMutation({
    mutationFn: (id) => {
      return isAnnouncements ? deleteAnnouncement(id) : deleteAssignment(id);
    },
    onSuccess: () => {
      alert("Data deleted successfully");
      window.location.reload();
    },
    onError: (err) => {
      console.error("Delete failed:", err);
      alert("Failed to delete item");
    },
  });

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteMutation.mutate(data.id);
    }
  };

  const handleView = () => {
    navigate("/app/courses/details", { state: { data } });
  };

  const handleSubmitClick = (e) => {
    e.stopPropagation();
    setShowSubmitModal(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/zip",
        "application/x-zip-compressed",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "image/png",
        "image/jpeg",
        "image/jpg",
      ];

      if (allowedTypes.includes(file.type) || file.name.endsWith(".zip")) {
        setSelectedFile(file);
      } else {
        alert("Please select a PDF, ZIP, DOC, DOCX, PNG, JPG, or JPEG file");
        e.target.value = "";
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submissionType === "file" && !selectedFile) {
      alert("Please select a file to submit");
      return;
    }

    if (submissionType === "link" && !submissionLink.trim()) {
      alert("Please enter a submission link");
      return;
    }

    submitMutation.mutate();
  };

  const submitMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("assignmentId", data.id);
      formData.append("studentId", studentId || "STUDENT_ID");
      formData.append("studentName", studentName || "Student Name");
      formData.append("submissionType", submissionType);

      if (submissionType === "file" && selectedFile) {
        formData.append("file", selectedFile);
        console.log("Submitting file:", selectedFile.name, selectedFile.type);
      } else if (submissionType === "link") {
        formData.append("link", submissionLink);
        console.log("Submitting link:", submissionLink);
      }

      console.log("Submitting assignment:", {
        assignmentId: data.id,
        studentId: studentId || "STUDENT_ID",
        submissionType,
      });

      return submitAssignment(formData);
    },
    onSuccess: (response) => {
      console.log("Submission successful:", response);
      alert("Assignment submitted successfully!");
      setShowSubmitModal(false);
      setSelectedFile(null);
      setSubmissionLink("");
      queryClient.invalidateQueries(["submissions"]);
      queryClient.invalidateQueries(["submissionStatus"]);
    },
    onError: (error) => {
      console.error("Submission failed:", error);
      console.error("Error response:", error.response?.data);
      const errorMessage =
        error.response?.data?.error || "Failed to submit assignment";
      alert(errorMessage);
    },
  });

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getFileIcon = (fileName) => {
    if (!fileName) return <MdUpload />;
    if (fileName.endsWith(".pdf"))
      return <FaFilePdf className="text-red-600" />;
    if (fileName.endsWith(".zip"))
      return <FaFileArchive className="text-yellow-600" />;
    if (fileName.endsWith(".doc") || fileName.endsWith(".docx"))
      return <FaFileWord className="text-blue-600" />;
    return <MdUpload />;
  };

  return (
    <>
      <div
        className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group overflow-hidden"
        onClick={handleView}
      >
        {/* Desktop/Tablet View (above 768px) */}
        <div className="hidden md:flex items-center gap-4 p-4">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                isAnnouncements ? "bg-purple-100" : "bg-blue-100"
              }`}
            >
              {isAnnouncements ? (
                <TfiAnnouncement
                  className={`text-2xl ${
                    isAnnouncements ? "text-purple-600" : "text-blue-600"
                  }`}
                />
              ) : (
                <MdOutlineAssignment className="text-2xl text-blue-600" />
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 truncate mb-1">
              {data.name}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
              <span className="truncate max-w-[200px]">{data.courseTitle}</span>
              {data.courseTitle && <span className="text-gray-400">•</span>}
              <span className="font-mono font-medium text-blue-700">
                {data.courseCode}
              </span>
              {data.points && (
                <>
                  <span className="text-gray-400">•</span>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-500 text-xs" />
                    <span>{data.points} pts</span>
                  </div>
                </>
              )}
              {data.submissionType && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="px-2 py-0.5 bg-gray-100 rounded text-xs">
                    {data.submissionType}
                  </span>
                </>
              )}
              {!isAnnouncements && data.dueDate && (
                <>
                  <span className="text-gray-400">•</span>
                  <div className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-xs text-gray-500" />
                    <span>Due {formatDate(data.dueDate)}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        isOpen
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {isOpen ? "Open" : "Closed"}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Show Submit button only if can submit and hasn't submitted */}
            {canSubmit && !hasSubmitted && (
              <button
                onClick={handleSubmitClick}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                aria-label="Submit Assignment"
              >
                <DocumentArrowUpIcon className="w-4 h-4" />
                Submit
              </button>
            )}
            {/* Show "Submitted" indicator if already submitted */}
            {!isAnnouncements && !isTeacher && hasSubmitted && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                <CheckCircleIcon className="w-5 h-5" />
                Submitted
              </div>
            )}
            {/* Show checkmark for overdue assignments */}
            {!isAnnouncements &&
              !canSubmit &&
              !isTeacher &&
              isOverdue &&
              !hasSubmitted && (
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <XMarkIcon className="text-2xl text-red-600" />
                </div>
              )}
            {isTeacher && (
              <button
                onClick={handleDelete}
                className="w-10 h-10 rounded-full hover:bg-red-50 flex items-center justify-center transition-colors"
                aria-label="Delete"
              >
                <MdDelete className="text-2xl text-red-600 hover:text-red-700" />
              </button>
            )}
            <div className="w-10 h-10 rounded-full bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
              <MdOutlineKeyboardArrowRight className="text-2xl text-blue-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Mobile View (below 768px) */}
        <div className="md:hidden p-4">
          <div className="flex items-start gap-3 mb-3">
            {/* Icon */}
            <div className="flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isAnnouncements ? "bg-purple-100" : "bg-blue-100"
                }`}
              >
                {isAnnouncements ? (
                  <TfiAnnouncement
                    className={`text-xl ${
                      isAnnouncements ? "text-purple-600" : "text-blue-600"
                    }`}
                  />
                ) : (
                  <MdOutlineAssignment className="text-xl text-blue-600" />
                )}
              </div>
            </div>

            {/* Title and Course Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2">
                {data.name}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-600">
                <span className="truncate max-w-[150px]">
                  {data.courseTitle}
                </span>
                <span className="text-gray-400">•</span>
                <span className="font-mono font-medium text-blue-700">
                  {data.courseCode}
                </span>
              </div>
            </div>
          </div>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
            {data.points && (
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                <FaStar className="text-yellow-500 text-[10px]" />
                <span className="text-gray-700 font-medium">
                  {data.points} pts
                </span>
              </div>
            )}
            {data.submissionType && (
              <div className="bg-gray-100 px-2 py-1 rounded text-gray-700">
                {data.submissionType}
              </div>
            )}
            {!isAnnouncements && data.dueDate && (
              <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded">
                <FaCalendarAlt className="text-[10px] text-blue-600" />
                <span className="text-gray-700">
                  {formatDate(data.dueDate)}
                </span>
              </div>
            )}
            {!isAnnouncements && data.dueDate && (
              <div
                className={`px-2 py-1 rounded font-medium ${
                  isOpen
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isOpen ? "Open" : "Closed"}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <div className="flex items-center gap-2">
              {/* Show Submit button only if can submit and hasn't submitted */}
              {canSubmit && !hasSubmitted && (
                <button
                  onClick={handleSubmitClick}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg transition-colors text-xs font-medium"
                >
                  <DocumentArrowUpIcon className="w-3.5 h-3.5" />
                  Submit
                </button>
              )}
              {/* Show "Submitted" indicator if already submitted */}
              {!isAnnouncements && !isTeacher && hasSubmitted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-medium">
                  <CheckCircleIcon className="w-4 h-4" />
                  Submitted
                </div>
              )}
              {/* Show X for overdue assignments not submitted */}
              {!isAnnouncements &&
                !canSubmit &&
                !isTeacher &&
                isOverdue &&
                !hasSubmitted && (
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                    <XMarkIcon className="w-5 h-5 text-red-600" />
                  </div>
                )}
            </div>
            <div className="flex items-center gap-2">
              {isTeacher && (
                <button
                  onClick={handleDelete}
                  className="w-9 h-9 rounded-full hover:bg-red-50 active:bg-red-100 flex items-center justify-center transition-colors"
                  aria-label="Delete"
                >
                  <MdDelete className="text-xl text-red-600" />
                </button>
              )}
              <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                <MdOutlineKeyboardArrowRight className="text-xl text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSubmitModal(false);
          }}
        >
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DocumentArrowUpIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Submit Assignment
                  </h2>
                  <p className="text-sm text-gray-500">{data.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <XMarkIcon className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Submission Type Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Submission Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmissionType("file")}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                      submissionType === "file"
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    }`}
                  >
                    <MdUpload className="text-xl" />
                    <span className="font-medium">File</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmissionType("link")}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                      submissionType === "link"
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    }`}
                  >
                    <FaLink className="text-lg" />
                    <span className="font-medium">Link</span>
                  </button>
                </div>
              </div>

              {/* File Upload */}
              {submissionType === "file" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload File
                  </label>
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept=".pdf,.zip,.doc,.docx,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      {selectedFile ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="text-3xl">
                            {getFileIcon(selectedFile.name)}
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {selectedFile.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <MdUpload className="text-4xl text-gray-400" />
                          <span className="text-sm font-medium text-gray-600">
                            Click to upload
                          </span>
                          <span className="text-xs text-gray-500">
                            PDF, ZIP, DOC, DOCX, PNG, JPG, JPEG (Max 50MB)
                          </span>
                        </div>
                      )}
                    </label>
                    {selectedFile && (
                      <button
                        type="button"
                        onClick={() => setSelectedFile(null)}
                        className="text-sm text-red-600 hover:text-red-700 font-medium"
                      >
                        Remove file
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Link Input */}
              {submissionType === "link" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Submission Link
                  </label>
                  <input
                    type="url"
                    value={submissionLink}
                    onChange={(e) => setSubmissionLink(e.target.value)}
                    placeholder="https://example.com/your-submission"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Enter a valid URL (e.g., Google Drive, GitHub, etc.)
                  </p>
                </div>
              )}

              {/* Due Date Warning */}
              {data.dueDate && (
                <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <FaCalendarAlt className="text-amber-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="font-medium text-amber-900">Due: </span>
                    <span className="text-amber-700">
                      {formatDate(data.dueDate)}
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                  disabled={submitMutation.isPending}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    submitMutation.isPending ||
                    (submissionType === "file" && !selectedFile) ||
                    (submissionType === "link" && !submissionLink.trim())
                  }
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitMutation.isPending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircleIcon className="w-5 h-5" />
                      Submit
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AllAssignments;
