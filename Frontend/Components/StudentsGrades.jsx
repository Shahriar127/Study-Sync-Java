import { useQuery } from "@tanstack/react-query";
import { MdGrade } from "react-icons/md";
import { useSelector } from "react-redux";
import {
  getCourses,
  studentEnrolledCourses,
  teacherEnrolledCourses,
} from "../Server/Axios/api";
import Card from "./Card";
import Error from "./Error";
import Loading from "./Loading";

const StudentsGrades = () => {
  let value = useSelector((state) => state.search.value);
  value = value.toLowerCase();
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  const isTeacher = user.role !== 0;

  const queryFn = isTeacher
    ? () => teacherEnrolledCourses(id)
    : () => studentEnrolledCourses(id);

  const { data, isPending, isError } = useQuery({
    queryKey: [isTeacher ? "teacher-enroll" : "student-enroll", id],
    queryFn,
  });

  const {
    data: coursesInfo,
    isPending: Pending,
    isError: e,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

//   if (isPending || Pending) return <Loading />;
//   if (isError || e) return <Error />;

  const courses = data.map((item) => {
    const match = coursesInfo.find(
      (course) => item.courseId === course.courseCode
    );

    return {
      ...item,
      courseCode: match?.courseCode ?? "",
      courseTitle: match?.courseTitle ?? "",
    };
  });
  console.log("StudentsGrades - courses:", courses);
  console.log("StudentsGrades - coursesInfo:", coursesInfo);

  const filterData = value
    ? courses.filter(
        (item) =>
          item.courseCode.toLowerCase().includes(value) ||
          item.courseTitle.toLowerCase().includes(value)
      )
    : courses;

  return (
    <div className="w-full">
      {/* Courses Grid */}
      {filterData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {filterData.map((item, index) => (
            <Card {...item} key={index} grades={true} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 sm:p-16 md:p-20 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MdGrade className="text-gray-400 text-3xl sm:text-4xl" />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              No Courses Available
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              {value
                ? "No courses match your search criteria."
                : "You haven't enrolled in any courses yet."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsGrades;
