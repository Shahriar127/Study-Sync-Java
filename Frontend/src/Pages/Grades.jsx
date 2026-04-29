import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { MdGrade } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import Error from "../../Components/Error";
import Loading from "../../Components/Loading";
import Search from "../../Components/Search";
import StudentsGrades from "../../Components/StudentsGrades";
import { setValue } from "../../Redux/searchValueSlice";
import {
  getCourses,
  studentEnrolledCourses,
  teacherEnrolledCourses,
} from "../../Server/Axios/api";

const Grades = () => {
  let dispatch = useDispatch();
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  const isTeacher = user.role !== 0;

  const { data, isPending, isError } = useQuery({
    queryKey: [isTeacher ? "teacher-enroll" : "student-enroll", id],
    queryFn: isTeacher
      ? () => teacherEnrolledCourses(id)
      : () => studentEnrolledCourses(id),
  });

  const {
    data: coursesInfo,
    isPending: Pending,
    isError: e,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  useEffect(() => {
    dispatch(setValue(""));
    return () => dispatch(setValue(""));
  }, [dispatch]);

  if (isPending || Pending) return <Loading />;
  if (isError || e) return <Error />;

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Title */}
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MdGrade className="text-blue-600 text-xl sm:text-2xl" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Grades
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {courses.length} {courses.length === 1 ? "course" : "courses"}{" "}
                  enrolled
                </p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="w-full">
            <Search />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <StudentsGrades />
      </div>
    </div>
  );
};

export default Grades;
