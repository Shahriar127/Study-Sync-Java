import { useQuery } from "@tanstack/react-query";
import { Download, FileText, Plus, Upload, User } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getFileByCourseCode } from "../Server/Axios/api";
import Error from "./Error";
import FileUploadModal from "./FileUploadModal";
import Loading from "./Loading";

const CourseFile = () => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.id;
  const isTeacher = user.role === 1 || user.role === 2 ? true : false;
  const { courseCode } = useParams();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const { data, isPending, isError } = useQuery({
    queryKey: ["filesAddedByTeacher", courseCode],
    queryFn: () => getFileByCourseCode(courseCode),
  });

//   if (isPending) return <Loading />;
//   if (isError) return <Error />;

  const files = data || [];

  const formatFileSize = (bytes) => {
    if (!bytes) return "N/A";
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="w-full mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Course Files
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {courseCode} • {files.length} file
                  {files.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {isTeacher && (
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Upload Files</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {/* Files Grid */}
        {files.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="group bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 overflow-hidden"
              >
                {/* File Header */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 border-b border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-blue-500 rounded-lg">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {file.filename || "Untitled File"}
                      </h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-base font-bold text-blue-600">
                          {formatFileSize(file.size)}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">File Size</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* File Info */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="truncate">
                      Uploaded by: {file.uploaderId || "Unknown"}
                    </span>
                  </div>

                  {file.id && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-xs">ID: {file.id}</span>
                    </div>
                  )}

                  {/* Download Button */}
                  <a
                    href={`/api/documents/download/unique/${file.uniqueId}`}
                    download
                    className="flex items-center justify-center gap-2 w-full mt-4 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
              <FileText className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No files uploaded yet
            </h3>
            <p className="text-gray-500 mb-6">
              {isTeacher
                ? "Upload files to share with your students"
                : "Your teacher hasn't uploaded any files yet"}
            </p>
            {isTeacher && (
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Upload className="w-5 h-5" />
                Upload Your First Files
              </button>
            )}
          </div>
        )}

        {/* Upload Modal */}
        <FileUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          courseCode={courseCode}
          uploaderId={id}
        />
      </div>
    </div>
  );
};

export default CourseFile;
