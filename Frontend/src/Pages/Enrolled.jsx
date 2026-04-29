import {
  AcademicCapIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AvailableCourses from "../../Components/AvailableCourses";
import Error from "../../Components/Error";
import Loading from "../../Components/Loading";
import Search from "../../Components/Search";
import { setValue } from "../../Redux/searchValueSlice";
import {
  studentEnrollCourses,
  studentEnrolledCourses,
  teacherEnrolledCourses,
} from "../../Server/Axios/api";

const Enrolled = () => {
  const user = useSelector((state) => state.logIn.user);

  const isTeacher = user.role !== 0;
  const [isShow, setIsshow] = useState(false);
  //   const [uId, setUId] = useState();
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  //   const [enrollCourse, setEnrollCourse] = useState([]);
  //   const [addCourse, setAddCourse] = useState();

  const enrollCoursed = useMutation({
    mutationFn: studentEnrollCourses,
    onSuccess: (data) => {
      alert(data);
      setIsshow(false);
    },
    onError: (err) => {
      console.error("Enroll Course failed:", err);
      alert(err.message);
    },
  });

  const enrollCourses = (e) => {
    e.preventDefault();
    const data = {
      studentId: id,
      uniqueId: e.target.uniqueId.value,
    };
    enrollCoursed.mutate(data);
  };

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
                  Enrolled Courses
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
        <AvailableCourses data={data} />
      </div>

      {/* Enroll Modal */}
      {!isTeacher && isShow && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <AcademicCapIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                    Enroll in Course
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Enter the unique course ID
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsshow(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={enrollCourses} className="p-4 sm:p-6">
              <div className="space-y-4 sm:space-y-5">
                {/* Unique ID Input */}
                <div>
                  <label
                    htmlFor="uniqueId"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Course Unique ID
                  </label>
                  <input
                    type="text"
                    name="uniqueId"
                    id="uniqueId"
                    placeholder="Enter unique course ID"
                    required
                    className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 placeholder:text-gray-400"
                  />
                </div>

                {/* Student ID Input (Read-only) */}
                <div>
                  <label
                    htmlFor="studentId"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Student ID
                  </label>
                  <input
                    type="text"
                    name="studentId"
                    id="studentId"
                    value={id}
                    readOnly
                    className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 mt-6 sm:mt-8">
                <button
                  type="button"
                  onClick={() => setIsshow(false)}
                  className="flex-1 px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 transition-all duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg active:shadow-sm transition-all duration-200 transform hover:scale-105 active:scale-100 text-sm sm:text-base"
                >
                  Enroll Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enrolled;
