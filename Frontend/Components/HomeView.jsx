import { FaBook, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HomeView = ({ item, index }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* Desktop/Tablet View (above 768px) */}
      <div
        className="hidden md:block bg-white hover:bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group mb-4"
        onClick={() =>
          navigate("/app/courses/details", {
            state: { data: item },
          })
        }
      >
        <div className="grid grid-cols-12 items-center gap-3 px-4 py-4">
          {/* Index */}
          <div className="col-span-1 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-semibold flex items-center justify-center text-sm">
              {index + 1}
            </div>
          </div>

          {/* Instructor Name */}
          <div className="col-span-3">
            <p className="text-sm font-medium text-gray-900 truncate">
              {item.name}
            </p>
            <p className="text-xs text-gray-500">Instructor</p>
          </div>

          {/* Course Title */}
          <div className="col-span-4">
            <div className="flex items-center gap-2">
              <FaBook className="text-gray-400 flex-shrink-0" />
              <p className="text-sm font-semibold text-gray-800 truncate">
                {item.courseTitle}
              </p>
            </div>
          </div>

          {/* Course Code */}
          <div className="col-span-3">
            <div className="inline-block px-3 py-1 bg-blue-50 rounded-full">
              <p className="text-sm font-mono font-semibold text-blue-700">
                {item.courseCode}
              </p>
            </div>
          </div>

          {/* Action Icon */}
          <div className="col-span-1 flex items-center justify-center">
            <FaChevronRight className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>

      {/* Mobile View (below 768px) */}
      <div
        className="md:hidden bg-white border border-gray-200 rounded-lg shadow-sm active:shadow-md transition-all cursor-pointer mb-4"
        onClick={() =>
          navigate("/app/courses/details", {
            state: { data: item },
          })
        }
      >
        <div className="p-3 sm:p-4">
          {/* Header with Index and Course Code */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-semibold flex items-center justify-center text-xs">
                {index + 1}
              </div>
              <div className="px-2 py-1 bg-blue-50 rounded">
                <p className="text-xs font-mono font-semibold text-blue-700">
                  {item.courseCode}
                </p>
              </div>
            </div>
            <FaChevronRight className="text-gray-400 text-sm" />
          </div>

          {/* Course Title */}
          <div className="mb-2">
            <div className="flex items-start gap-2">
              <FaBook className="text-gray-400 text-sm mt-0.5 flex-shrink-0" />
              <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                {item.courseTitle}
              </p>
            </div>
          </div>

          {/* Instructor */}
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <span className="font-medium">Instructor:</span>
            <span className="truncate">{item.name}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeView;
