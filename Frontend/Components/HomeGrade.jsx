import { useQuery } from "@tanstack/react-query";
import { FaChevronDown, FaChevronUp, FaGraduationCap } from "react-icons/fa";
import { useSelector } from "react-redux";
import { getCourses, getGradesById } from "../Server/Axios/api";
import Error from "./Error";
import Loading from "./Loading";

const HomeGrade = ({ isOpen = false, onToggle }) => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;

  const { data, isPending, isError } = useQuery({
    queryKey: ["student-grades", id],
    queryFn: () => getGradesById(id),
  });

  const {
    data: courses,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const finalData = data?.map((item) => {
    const match = courses?.find(
      (course) => course.courseCode === item.courseCode
    );

    return {
      ...item,
      courseTitle: match?.courseTitle ?? "",
    };
  });

  console.log(finalData);

//   if (isPending || p) return <Loading />;
//   if (isError || e) return <Error />;

  return (
    <div className="w-full">
      {/* Header */}
      <button
        className="w-full flex items-center justify-between bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all duration-300 p-3 sm:p-4 md:p-5 rounded-xl shadow-md hover:shadow-xl cursor-pointer group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label="Toggle grades view"
      >
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 select-none">
          {/* Icon */}
          <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300">
            <FaGraduationCap className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white" />
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base sm:text-lg md:text-xl lg:text-2xl text-white">
            My Grades
          </h3>

          {/* Count Badge */}
          <span className="min-w-[28px] sm:min-w-[32px] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white/90 text-green-600 text-xs sm:text-sm md:text-base font-bold rounded-full shadow-sm">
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
        style={{ maxHeight: isOpen ? "100vh" : "0px" }}
      >
        <div className="bg-gradient-to-br from-gray-50 to-green-50 rounded-xl p-3 sm:p-4 md:p-5 shadow-inner">
          {finalData && finalData.length > 0 ? (
            <>
              {/* Desktop Table View (above 1250px) */}
              <div className="hidden min-[1250px]:block overflow-x-auto bg-white rounded-lg shadow-md">
                <table className="min-w-full text-xs sm:text-sm md:text-base">
                  <thead className="bg-gradient-to-r from-green-500 to-green-600">
                    <tr>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        Course Code
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-white border-r border-green-400">
                        Course Title
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        CT-1
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        CT-2
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        CT-3
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        Assign-1
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white border-r border-green-400">
                        Assign-2
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-white">
                        Average
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {finalData.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-green-50 transition-colors duration-200"
                      >
                        <td className="px-4 py-3 text-center font-semibold text-green-700 bg-green-50/50">
                          {item.courseCode}
                        </td>
                        <td className="px-4 py-3 text-left text-gray-700">
                          {item.courseTitle || "N/A"}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-800 font-medium">
                          {item.ctScores?.[0] ?? "-"}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-800 font-medium">
                          {item.ctScores?.[1] ?? "-"}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-800 font-medium">
                          {item.ctScores?.[2] ?? "-"}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-800 font-medium">
                          {item.assignmentScores?.[0] ?? "-"}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-800 font-medium">
                          {item.assignmentScores?.[1] ?? "-"}
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-lg text-green-600 bg-green-50/50">
                          {item.avg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View (below 1250px) */}
              <div className="min-[1250px]:hidden space-y-2 sm:space-y-3">
                {finalData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 overflow-hidden transition-all duration-300"
                  >
                    {/* Course Header */}
                    <div className="bg-gradient-to-r from-green-500 to-green-600 px-3 py-2.5 border-b border-green-400">
                      <div className="font-bold text-sm sm:text-base text-white">
                        {item.courseCode}
                      </div>
                      <div className="text-xs sm:text-sm text-green-100 mt-0.5">
                        {item.courseTitle || "N/A"}
                      </div>
                    </div>

                    {/* Scores Grid */}
                    <div className="p-3 sm:p-4 space-y-3">
                      {/* CT Scores */}
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-2">
                          Class Tests
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="bg-green-50 rounded-lg p-2 text-center">
                            <div className="text-xs text-gray-600 font-medium">
                              CT-1
                            </div>
                            <div className="text-base sm:text-lg font-bold text-green-600 mt-1">
                              {item.ctScores?.[0] ?? "-"}
                            </div>
                          </div>
                          <div className="bg-green-50 rounded-lg p-2 text-center">
                            <div className="text-xs text-gray-600 font-medium">
                              CT-2
                            </div>
                            <div className="text-base sm:text-lg font-bold text-green-600 mt-1">
                              {item.ctScores?.[1] ?? "-"}
                            </div>
                          </div>
                          <div className="bg-green-50 rounded-lg p-2 text-center">
                            <div className="text-xs text-gray-600 font-medium">
                              CT-3
                            </div>
                            <div className="text-base sm:text-lg font-bold text-green-600 mt-1">
                              {item.ctScores?.[2] ?? "-"}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Assignment Scores */}
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-2">
                          Assignments
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-blue-50 rounded-lg p-2 text-center">
                            <div className="text-xs text-gray-600 font-medium">
                              Assignment-1
                            </div>
                            <div className="text-base sm:text-lg font-bold text-blue-600 mt-1">
                              {item.assignmentScores?.[0] ?? "-"}
                            </div>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-2 text-center">
                            <div className="text-xs text-gray-600 font-medium">
                              Assignment-2
                            </div>
                            <div className="text-base sm:text-lg font-bold text-blue-600 mt-1">
                              {item.assignmentScores?.[1] ?? "-"}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Average */}
                      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg px-3 py-2.5 shadow-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-white">
                            Overall Average
                          </span>
                          <span className="text-xl sm:text-2xl font-bold text-white">
                            {item.avg}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 sm:py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mb-4">
                <FaGraduationCap className="text-2xl sm:text-3xl text-gray-400" />
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-500 font-medium">
                No grades available
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Your grades will appear here once they are posted
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeGrade;
