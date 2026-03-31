import { AcademicCapIcon } from "@heroicons/react/24/outline";
import { useQuery } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AvailableCourses from "../../Components/AvailableCourses";
import Error from "../../Components/Error";
import Loading from "../../Components/Loading";
import Search from "../../Components/Search";
import { setValue } from "../../Redux/searchValueSlice";
import {
  studentEnrolledCourses,
  teacherEnrolledCourses,
} from "../../Server/Axios/api";

const Files = () => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  const isTeacher = user.role !== 0;
  const [isShow, setIsshow] = useState(false);
  //   const [uId, setUId] = useState();
  //   const [enrollCourse, setEnrollCourse] = useState([]);
  //   const [addCourse, setAddCourse] = useState();

  let dispatch = useDispatch();

  useEffect(() => {
    dispatch(setValue(""));
    return () => dispatch(setValue(""));
  }, [dispatch]);

  const queryFn = isTeacher
    ? () => teacherEnrolledCourses(id)
    : () => studentEnrolledCourses(id);

  const { data, isPending, isError } = useQuery({
    queryKey: [isTeacher ? "teacher-enroll" : "student-enroll", id],
    queryFn,
  });

  if (isPending) return <Loading />;
  if (isError) return <Error />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Title and Count */}
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <AcademicCapIcon className="text-blue-600 text-xl sm:text-2xl w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Courses
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {data.length} {data.length === 1 ? "course" : "courses"}{" "}
                  enrolled
                </p>
              </div>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="flex flex-col md:flex-row justify-between gap-2">
            <div className="w-full">
              <Search />
            </div>
            {!isTeacher && (
              <button
                onClick={() => setIsshow(!isShow)}
                className="relative px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:from-blue-800 active:to-blue-900 border border-blue-700 shadow-md hover:shadow-lg active:shadow-sm text-white font-semibold text-sm sm:text-base md:text-lg flex justify-center items-center gap-2 cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-100 w-full sm:w-auto"
              >
                <PlusIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="whitespace-nowrap">Enroll Course</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <AvailableCourses data={data} isFile={true} />
      </div>
    </div>
  );
};

export default Files;
