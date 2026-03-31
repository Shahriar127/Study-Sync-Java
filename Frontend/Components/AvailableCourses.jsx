import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getCourses } from "../Server/Axios/api";
import Card from "./Card";
import Error from "./Error";
import Loading from "./Loading";

const AvailableCourses = ({ data, isFile = false }) => {
  let searchValue = useSelector((state) => state.search.value);
  searchValue = searchValue.toLowerCase();
  const {
    data: coursesInfo,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const mergedCourses = data.map((course) => {
    const match = coursesInfo?.find(
      (info) => info.courseCode === course.courseId
    );
    return {
      ...course,
      courseCode: match?.courseCode || "",
      courseTitle: match?.courseTitle || "",
    };
  });
  console.log("AvailableCourses - mergedCourses:", mergedCourses);
  console.log("AvailableCourses - coursesInfo:", coursesInfo);

  const courses = mergedCourses.filter(
    (item) =>
      item.courseCode.toLowerCase().includes(searchValue) ||
      item.courseTitle.toLowerCase().includes(searchValue)
  );

//   if (isPending) return <Loading />;
//   if (isError) return <Error />;

  return (
    <div className="space-y-6">
      {courses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {courses.map((course, index) => (
            <Card {...course} key={index} isFile={isFile} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 sm:p-16 md:p-20 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              No Courses Found
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              {searchValue
                ? "No courses match your search criteria."
                : "You haven't enrolled in any courses yet."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailableCourses;
