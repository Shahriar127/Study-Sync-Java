import { useQuery } from "@tanstack/react-query";
import { FaCheckCircle, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useSelector } from "react-redux";
import { getCourses, studentEnrolledCourses } from "../Server/Axios/api";
import Error from "./Error";
import Loading from "./Loading";

const HomeEnroll = ({ isOpen = false, onToggle }) => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;

  const {
    data: courses,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const { data, isPending, isError } = useQuery({
    queryKey: ["student-enroll", id],
    queryFn: () => studentEnrolledCourses(id),
  });

  const finalData = data?.map((item) => {
    const match = courses?.find(
      (course) => course.courseCode === item.courseId
    );

    return {
      ...item,
      courseTitle: match?.courseTitle ?? "",
    };
  });

//   if (isPending || p) return <Loading />;
//   if (isError || e) return <Error />;

  return (
    <div className="w-full">
      {/* Header */}
      <button
        className="w-full flex items-center justify-between bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 transition-all duration-300 p-3 sm:p-4 md:p-5 rounded-xl shadow-md hover:shadow-xl cursor-pointer group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label="Toggle enrolled courses view"
      >
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 select-none">
          {/* Icon */}
          <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300">
            <FaCheckCircle className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white" />
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base sm:text-lg md:text-xl lg:text-2xl text-white">
            Enrolled Courses
          </h3>

          {/* Count Badge */}
          <span className="min-w-[28px] sm:min-w-[32px] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white/90 text-purple-600 text-xs sm:text-sm md:text-base font-bold rounded-full shadow-sm">
            {finalData?.length || 0}
          </span>
        </div>

        {/* Toggle Icon */}
        <div className="text-white transition-transform duration-300">
          {isOpen ? (
            <FaChevronUp className="text-base sm:text-lg md:text-xl" />
          ) : (
            <FaChevronDown className="text-base sm:text-lg md:text-xl" />
          )}
        </div>
      </button>

      {/* Content */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "opacity-100 mt-3 sm:mt-4" : "opacity-0 pointer-events-none"
        }`}
        style={{ maxHeight: isOpen ? "80vh" : "0px" }}
      >
        <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-3 sm:p-4 md:p-5 shadow-inner">
          {finalData && finalData.length > 0 ? (
            <>
              {/* Desktop Table View (above 1250px) */}
              <div className="hidden min-[1250px]:block overflow-x-auto overflow-y-auto max-h-[70vh] bg-white rounded-lg shadow-md">
                <table className="min-w-full text-xs sm:text-sm md:text-base">
                  <thead className="bg-gradient-to-r from-purple-500 to-purple-600 sticky top-0 z-10">
                    <tr>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-purple-400 w-32">
                        Unique ID
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-purple-400 w-32">
                        Student ID
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-purple-400 w-36">
                        Course Code
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-white">
                        Course Title
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {finalData.map((item) => (
                      <tr
                        key={item.uniqueId}
                        className="hover:bg-purple-50 transition-colors duration-200"
                      >
                        <td className="px-4 py-3 font-medium text-gray-800 text-center">
                          {item.uniqueId}
                        </td>
                        <td className="px-4 py-3 text-gray-700 text-center">
                          {item.studentId}
                        </td>
                        <td className="px-4 py-3 font-semibold text-purple-600 text-center">
                          {item.courseId}
                        </td>
                        <td className="px-4 py-3 text-gray-700 text-left">
                          {item.courseTitle || "N/A"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View (below 1250px) */}
              <div className="min-[1250px]:hidden space-y-2 sm:space-y-3 max-h-[70vh] overflow-y-auto">
                {finalData.map((item) => (
                  <div
                    key={item.uniqueId}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 overflow-hidden transition-all duration-300"
                  >
                    {/* Course Header */}
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-3 py-2.5">
                      <div className="font-bold text-sm sm:text-base text-white">
                        {item.courseId}
                      </div>
                      <div className="text-xs sm:text-sm text-purple-100 mt-0.5">
                        {item.courseTitle || "N/A"}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-3 sm:p-4 space-y-2.5">
                      <div className="flex justify-between items-center bg-purple-50 rounded-lg p-2">
                        <span className="text-xs sm:text-sm text-gray-600 font-medium">
                          Unique ID
                        </span>
                        <span className="text-sm sm:text-base font-bold text-purple-600">
                          {item.uniqueId}
                        </span>
                      </div>

                      <div className="flex justify-between items-center bg-gray-50 rounded-lg p-2">
                        <span className="text-xs sm:text-sm text-gray-600 font-medium">
                          Student ID
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-gray-800">
                          {item.studentId}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 sm:py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mb-4">
                <FaCheckCircle className="text-2xl sm:text-3xl text-gray-400" />
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-500 font-medium">
                No enrolled courses
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Your enrolled courses will appear here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeEnroll;
