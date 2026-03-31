import { BookOpenIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import "../Styles/Card.scss";

const Card = (props) => {
  const { courseCode, courseTitle, grades, uniqueId, isFile } = props;
  const navigate = useNavigate();

  console.log("Card props:", { courseCode, courseTitle, grades, uniqueId });

  return (
    <div
      className="card group relative bg-white rounded-lg sm:rounded-xl cursor-pointer border-2 border-gray-200 hover:border-blue-500 overflow-hidden transition-all duration-300 hover:shadow-xl w-full"
      onClick={() =>
        navigate(
          `${
            isFile
              ? `${courseCode}`
              : !grades
              ? `/app/courses/enrolled/${courseCode}`
              : `/app/courses/grades/${courseCode}`
          }`,
          {
            state: {
              courseTitle,
            },
          }
        )
      }
    >
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Content Container */}
      <div className="relative p-3 sm:p-4 md:p-5 lg:p-6 flex flex-col h-full min-h-[120px] xs:min-h-[140px] sm:min-h-[160px] md:min-h-[180px]">
        {/* Icon and Course Code */}
        <div className="flex items-start justify-between mb-2 sm:mb-3 md:mb-4 gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-1 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300 flex-shrink-0">
              {grades ? (
                <ChartBarIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
              ) : (
                <BookOpenIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
              )}
            </div>
            <div className="px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 bg-gray-100 rounded-full group-hover:bg-blue-100 transition-colors duration-300 min-w-0 max-w-[120px] sm:max-w-[150px]">
              <span className="text-[10px] xs:text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-blue-700 transition-colors duration-300 truncate block">
                {courseCode}
              </span>
            </div>
          </div>

          {/* Arrow Icon - Always visible on right */}
          <div className="hidden md:block opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0">
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>

        {/* Unique ID Display - Separate row to avoid overlap */}
        {uniqueId && (
          <div className="flex items-center gap-1 md:gap-2 mb-2 sm:mb-3">
            <span className="text-[10px] md:text-xs text-gray-400">
              Enrollment ID:
            </span>
            <span className="text-[10px] md:text-xs font-mono text-gray-600 group-hover:text-blue-600 transition-colors duration-300 truncate">
              {uniqueId}
            </span>
          </div>
        )}

        {/* Course Title */}
        <div className="flex-1 flex items-center mb-2 sm:mb-0">
          <h3 className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-800 group-hover:text-blue-700 transition-colors duration-300 line-clamp-2 leading-tight sm:leading-normal">
            {courseTitle}
          </h3>
        </div>

        {/* Footer Badge */}
        <div className="mt-2 sm:mt-3 md:mt-4 pt-2 sm:pt-3 md:pt-4 border-t border-gray-100 group-hover:border-blue-200 transition-colors duration-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] xs:text-xs sm:text-sm text-gray-500 group-hover:text-blue-600 font-medium transition-colors duration-300 truncate">
              {grades ? "View Grades" : "View Course"}
            </span>
            <div className="flex items-center gap-1 flex-shrink-0">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500"></div>
              <span className="text-[10px] xs:text-xs text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shine Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"></div>
    </div>
  );
};

export default Card;
