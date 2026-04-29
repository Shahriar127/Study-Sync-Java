import {
  CalendarIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DocumentArrowDownIcon,
  DocumentTextIcon,
  LinkIcon,
  UserCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  FaFileArchive,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";
import { getAssignmentSubmissions } from "../Server/Axios/api";

const SubmissionDrawer = ({ isOpen, onClose, assignment }) => {
  const [expandedSubmissionId, setExpandedSubmissionId] = useState(null);

  // Log assignment data when drawer opens
  if (isOpen) {
    console.log("SubmissionDrawer - isOpen:", isOpen);
    console.log("SubmissionDrawer - assignment:", assignment);
    console.log("SubmissionDrawer - assignment.id:", assignment?.id);
  }

  const {
    data: submissions = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["submissions", assignment?.id],
    queryFn: async () => {
      console.log("Fetching submissions for assignment ID:", assignment?.id);
      const result = await getAssignmentSubmissions(assignment.id);
      console.log("Submissions fetched successfully:", result);
      return result;
    },
    enabled: isOpen && !!assignment?.id,
    retry: 1,
  });

  // Log errors
  if (isError) {
    console.error("Failed to fetch submissions:", error);
  }

  const getFileIcon = (fileName, fileType) => {
    if (!fileName && !fileType) return <DocumentTextIcon className="w-5 h-5" />;

    const ext = fileName?.toLowerCase();
    if (ext?.endsWith(".pdf") || fileType?.includes("pdf")) {
      return <FaFilePdf className="text-red-600" />;
    }
    if (ext?.endsWith(".zip") || fileType?.includes("zip")) {
      return <FaFileArchive className="text-yellow-600" />;
    }
    if (
      ext?.endsWith(".doc") ||
      ext?.endsWith(".docx") ||
      fileType?.includes("word")
    ) {
      return <FaFileWord className="text-blue-600" />;
    }
    if (
      ext?.endsWith(".jpg") ||
      ext?.endsWith(".jpeg") ||
      ext?.endsWith(".png") ||
      fileType?.includes("image")
    ) {
      return <FaFileImage className="text-green-600" />;
    }
    return <DocumentTextIcon className="w-5 h-5 text-gray-600" />;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDownload = (filePath) => {
    if (filePath) {
      window.open(filePath, "_blank");
    }
  };

  const toggleExpand = (submissionId) => {
    setExpandedSubmissionId(
      expandedSubmissionId === submissionId ? null : submissionId
    );
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[500px] md:w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 shadow-sm z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                Submissions
              </h2>
              <p className="text-sm text-gray-600 line-clamp-2">
                {assignment?.name}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-mono bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {assignment?.courseCode}
                </span>
                <span className="text-xs text-gray-500">
                  {submissions.length} submission
                  {submissions.length !== 1 && "s"}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <XMarkIcon className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600">Loading submissions...</p>
            </div>
          )}

          {isError && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <XMarkIcon className="w-8 h-8 text-red-600" />
              </div>
              <p className="text-red-600 font-medium">
                Failed to load submissions
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {error?.message || "Please try again later"}
              </p>
              {error?.response?.data && (
                <p className="text-xs text-gray-400 mt-2 font-mono">
                  {JSON.stringify(error.response.data)}
                </p>
              )}
            </div>
          )}

          {!isLoading && !isError && submissions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <DocumentArrowDownIcon className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium text-lg">
                No submissions yet
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Students haven't submitted this assignment
              </p>
            </div>
          )}

          {!isLoading && !isError && submissions.length > 0 && (
            <div className="space-y-3">
              {submissions.map((submission) => {
                const isExpanded = expandedSubmissionId === submission.id;

                return (
                  <div
                    key={submission.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {/* Submission Header */}
                    <div
                      className="p-4 bg-white hover:bg-gray-50 cursor-pointer"
                      onClick={() => toggleExpand(submission.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <UserCircleIcon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-800 truncate">
                                {submission.studentName || "Unknown Student"}
                              </h3>
                              <p className="text-sm text-gray-600 font-mono">
                                ID: {submission.studentId}
                              </p>
                            </div>
                            <button
                              className="flex-shrink-0 w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(submission.id);
                              }}
                            >
                              {isExpanded ? (
                                <ChevronUpIcon className="w-5 h-5 text-gray-600" />
                              ) : (
                                <ChevronDownIcon className="w-5 h-5 text-gray-600" />
                              )}
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{formatDate(submission.submissionDate)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="border-t border-gray-200 bg-gray-50 p-4 space-y-3">
                        {/* Submission Type */}
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">
                            Type:
                          </span>
                          <span className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded capitalize">
                            {submission.submissionType || "File"}
                          </span>
                        </div>

                        {/* File Submission */}
                        {submission.submissionType === "file" &&
                          submission.filePath && (
                            <div className="space-y-2">
                              <span className="text-sm font-medium text-gray-700">
                                File:
                              </span>
                              <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                  <div className="text-2xl flex-shrink-0">
                                    {getFileIcon(
                                      submission.fileName,
                                      submission.fileType
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-800 truncate">
                                      {submission.fileName || "Submitted File"}
                                    </p>
                                    {submission.fileType && (
                                      <p className="text-xs text-gray-500">
                                        {submission.fileType}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                <button
                                  onClick={() =>
                                    handleDownload(submission.filePath)
                                  }
                                  className="flex-shrink-0 ml-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                                >
                                  <DocumentArrowDownIcon className="w-4 h-4" />
                                  View
                                </button>
                              </div>
                            </div>
                          )}

                        {/* Link Submission */}
                        {submission.submissionType === "link" &&
                          submission.submissionLink && (
                            <div className="space-y-2">
                              <span className="text-sm font-medium text-gray-700">
                                Link:
                              </span>
                              <div className="flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-lg">
                                <LinkIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <a
                                  href={submission.submissionLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-blue-600 hover:text-blue-700 hover:underline truncate flex-1"
                                >
                                  {submission.submissionLink}
                                </a>
                              </div>
                            </div>
                          )}

                        {/* Status */}
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">
                            Status:
                          </span>
                          <span
                            className={`text-sm px-2 py-1 rounded capitalize ${
                              submission.status === "submitted"
                                ? "bg-green-100 text-green-700"
                                : submission.status === "graded"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {submission.status || "Submitted"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SubmissionDrawer;
