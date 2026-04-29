import { useState } from "react";
import { FaBook, FaCalendarAlt, FaCode, FaStar } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import cat from "../src/assets/images/cat.jpg";
import SubmissionDrawer from "./SubmissionDrawer";

const View = () => {
  const location = useLocation();
  const data = location.state?.data;
  const [showSubmissionDrawer, setShowSubmissionDrawer] = useState(false);

  // TODO: Replace with actual user context from authentication
  const user = useSelector((state) => state.logIn.user);
  const isTeacher = user.role !== 0;
  const isAssignment = data && data.dueDate !== undefined; // Check if it's an assignment (has dueDate)

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex-1">
              Department of Computer Science and Engineering
            </h1>

            {/* View Submissions Button - Only for teachers viewing assignments */}
            {isTeacher && isAssignment && (
              <button
                onClick={() => setShowSubmissionDrawer(true)}
                className="ml-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium flex items-center gap-2 shadow-lg"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
                View Submissions
              </button>
            )}
          </div>

          {/* Course Info Grid */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 sm:p-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Course Title */}
              <div className="flex items-start gap-3">
                <FaBook className="text-xl sm:text-2xl mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm opacity-80">Course Title</p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold">
                    {data?.courseTitle || "N/A"}
                  </p>
                </div>
              </div>

              {/* Course Code */}
              <div className="flex items-start gap-3 md:justify-end">
                <FaCode className="text-xl sm:text-2xl mt-1 flex-shrink-0" />
                <div className="md:text-right">
                  <p className="text-xs sm:text-sm opacity-80">Course Code</p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold font-mono">
                    {data?.courseCode || "N/A"}
                  </p>
                </div>
              </div>

              {/* Points */}
              <div className="flex items-start gap-3">
                <FaStar className="text-xl sm:text-2xl mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm opacity-80">Points</p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold">
                    {data?.points || "N/A"}
                  </p>
                </div>
              </div>

              {/* Due Date */}
              <div className="flex items-start gap-3 md:justify-end">
                <FaCalendarAlt className="text-xl sm:text-2xl mt-1 flex-shrink-0" />
                <div className="md:text-right">
                  <p className="text-xs sm:text-sm opacity-80">Due Date</p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold">
                    {formatDate(data?.dueDate)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-12">
        {/* Title */}
        {data?.name && (
          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center">
              {data.name}
            </h2>
          </div>
        )}

        {/* Description */}
        {data?.description && (
          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-600 rounded"></span>
              Description
            </h3>
            <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap break-words">
                {data.description}
              </p>
            </div>
          </div>
        )}

        {/* Image */}
        {data?.filePath || cat ? (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-8">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-600 rounded"></span>
              Attachment
            </h3>
            <div className="rounded-lg overflow-hidden border border-gray-200">
              <img
                src={data?.filePath || cat}
                alt={data?.name || "Attachment"}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.src = cat;
                }}
              />
            </div>
          </div>
        ) : null}

        {/* Empty State */}
        {!data?.name && !data?.description && !data?.imageUrl && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 text-5xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No Content Available
            </h3>
            <p className="text-gray-500">
              This item doesn't have any additional content to display.
            </p>
          </div>
        )}
      </div>

      {/* Submission Drawer - Only for assignments */}
      {isAssignment && (
        <SubmissionDrawer
          isOpen={showSubmissionDrawer}
          onClose={() => setShowSubmissionDrawer(false)}
          assignment={data}
        />
      )}
    </div>
  );
};

export default View;
