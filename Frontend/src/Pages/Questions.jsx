import { useQuery } from "@tanstack/react-query";
import { Download, HelpCircle, Plus, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Error from "../../Components/Error";
import Loading from "../../Components/Loading";
import ResourceUploadModal from "../../Components/ResourceUploadModal";
import Search from "../../Components/Search";
import { setValue } from "../../Redux/searchValueSlice";
import { getQuestion } from "../../Server/Axios/api";

const Questions = () => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  const searchValue = useSelector((state) => state.search.value.toLowerCase());
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const { data, isPending, isError } = useQuery({
    queryKey: ["question"],
    queryFn: getQuestion,
  });

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setValue(""));
    return () => dispatch(setValue(""));
  }, [dispatch]);

  if (isPending) return <Loading />;
  if (isError) return <Error />;

  const questions = data || [];

  // Filter by search
  const filteredQuestions = questions.filter(
    (question) =>
      question.filename?.toLowerCase().includes(searchValue) ||
      question.courseCode?.toLowerCase().includes(searchValue)
  );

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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Questions
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {filteredQuestions.length} question
                  {filteredQuestions.length !== 1 ? "s" : ""} available
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Upload Questions</span>
            </button>
          </div>

          {/* Search */}
          <div className="w-full">
            <Search />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredQuestions.map((question) => (
              <div
                key={question.id}
                className="group bg-white rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-200 overflow-hidden"
              >
                {/* Question Header */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 border-b border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-orange-500 rounded-lg">
                      <HelpCircle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                        {question.filename || "Untitled Question"}
                      </h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-base font-bold text-orange-600">
                          {formatFileSize(question.size)}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">File Size</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Question Info */}
                <div className="p-4 space-y-3">
                  {question.courseCode && (
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                        {question.courseCode}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="truncate">
                      Uploaded by: {question.uploaderId || "Unknown"}
                    </span>
                  </div>

                  {/* Download Button */}
                  <a
                    href={`/api/documents/download/unique/${question.uniqueId}`}
                    download
                    className="flex items-center justify-center gap-2 w-full mt-4 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-amber-700 transition-all"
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 mb-4">
              <HelpCircle className="w-10 h-10 text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No questions found
            </h3>
            <p className="text-gray-500 mb-6">
              {searchValue
                ? "Try adjusting your search"
                : "Upload questions to get started"}
            </p>
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Upload className="w-5 h-5" />
              Upload Your First Question
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      <ResourceUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        uploaderId={id}
        resourceType="question"
        queryKey="question"
      />
    </div>
  );
};

export default Questions;
