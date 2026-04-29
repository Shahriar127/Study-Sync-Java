import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { MdAssignment } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import AllAssignments from "../../Components/AllAssignments";
import AssignmentButton from "../../Components/AssignmentButton";
import DraftButton from "../../Components/DraftButton";
import Error from "../../Components/Error";
import Loading from "../../Components/Loading";
import Search from "../../Components/Search";
import { setValue } from "../../Redux/searchValueSlice";
import {
  getAllAssignments,
  getAssignments,
  studentEnrolledCourses,
} from "../../Server/Axios/api";

const Assignment = () => {
  let value = useSelector((state) => state.search.value.toLowerCase());
  let dispatch = useDispatch();

  const user = useSelector((state) => state.logIn.user);

  const id = user?.role === 0 ? user?.studentsId : user?.teachersId;
  const isTeacher = user?.role !== 0;
  const studentId = user?.role === 0 ? user?.studentsId : "";
  const studentName = user?.role === 0 ? user?.studentName : "";

  const { data, isPending, isError } = useQuery({
    queryKey: ["assignments"],
    queryFn: isTeacher ? () => getAssignments(id) : getAllAssignments,
  });

  const {
    data: enrolledCourses,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["student-enroll", id],
    queryFn: () => studentEnrolledCourses(id),
  });

  useEffect(() => {
    dispatch(setValue(""));
    return () => dispatch(setValue(""));
  }, [dispatch]);

//   if (isPending || p || !data) return <Loading />;
//   if (isError || e || !enrolledCourses) return <Error />;

  const publishAssignments = (data ?? [])
    .filter((item) => item?.publish)
    .filter(
      (item) =>
        !value ||
        item?.name?.toLowerCase().includes(value) ||
        item?.courseCode?.toLowerCase().includes(value) ||
        item?.courseTitle?.toLowerCase().includes(value)
    )
    .filter(
      (item) =>
        isTeacher ||
        (enrolledCourses ?? []).some(
          (course) => course?.courseId === item?.courseCode
        )
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MdAssignment className="text-blue-600 text-xl sm:text-2xl" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Assignments
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {publishAssignments.length}{" "}
                  {publishAssignments.length === 1
                    ? "assignment"
                    : "assignments"}{" "}
                  found
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-2">
            <div className="w-full">
              <Search />
            </div>
            {isTeacher && <AssignmentButton name="Assignment" />}
            {isTeacher && <DraftButton from="/app/courses/assignments" />}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {publishAssignments.length > 0 ? (
          <div className="space-y-3 sm:space-y-4">
            {publishAssignments.map((item) => (
              <AllAssignments
                key={item?.id}
                data={item}
                isTeacher={isTeacher}
                studentId={studentId}
                studentName={studentName}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 sm:p-16 md:p-20 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MdAssignment className="text-gray-400 text-3xl sm:text-4xl" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                No Assignments Available
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                {isTeacher
                  ? "Create your first assignment to get started."
                  : "Check back later for new assignments."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignment;
