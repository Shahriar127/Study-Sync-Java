import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  getStudentEnrollCoursesByCourseCode,
  getStudentInfo,
} from "../Server/Axios/api";
import "../Styles/Card.scss";
import Error from "./Error";
import Loading from "./Loading";

const EnrolledDetails = () => {
  const { courseCode } = useParams();
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isPending, isError } = useQuery({
    queryKey: ["course-enroll", courseCode],
    queryFn: () => getStudentEnrollCoursesByCourseCode(courseCode),
  });
  const {
    data: studentInfo,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["student-info"],
    queryFn: getStudentInfo,
  });

  if (isPending || p || !data) return <Loading />;
  if (isError || e || !studentInfo) return <Error />;

  const students = (data ?? [])
    .map((course) =>
      (studentInfo ?? []).find((s) => s?.studentsId === course?.studentId)
    )
    .filter(Boolean);

  const filteredStudents = (students ?? []).filter((student) => {
    const query = searchQuery?.toLowerCase() ?? "";
    return (
      student?.studentName?.toLowerCase()?.includes(query) ||
      student?.studentsId?.toLowerCase()?.includes(query) ||
      student?.studentMail?.toLowerCase()?.includes(query)
    );
  });

  return (
    <div className="w-full h-full p-4 sm:p-6 lg:p-8">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Enrolled Students
          </h2>
          <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
            {filteredStudents.length}{" "}
            {filteredStudents.length === 1 ? "Student" : "Students"}
          </div>
        </div>
        <p className="text-sm text-gray-500">
          View all students enrolled in this course
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors duration-150"
            placeholder="Search by name, student ID, or email..."
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <svg
                className="h-5 w-5 text-gray-400 hover:text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 text-sm font-semibold text-gray-700 border-b border-gray-200">
          <div className="col-span-1 flex items-center justify-center">#</div>
          <div className="col-span-4 flex items-center pl-[37px]">
            Student Name
          </div>
          <div className="col-span-3 flex items-center -ml-1">Student ID</div>
          <div className="col-span-4 flex items-center ">Email</div>
        </div>

        <div className="divide-y divide-gray-200">
          {(filteredStudents ?? []).map((student, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
            >
              <div className="col-span-1 flex items-center justify-center">
                <span className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {index + 1}
                </span>
              </div>
              <div className="col-span-4 flex items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-200">
                    {student?.picturePath ? (
                      <img
                        src={student.picturePath}
                        alt={student?.studentName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
                        {student?.studentName?.charAt(0)?.toUpperCase()}
                      </div>
                    )}
                  </div>
                  <span className="font-medium text-gray-800">
                    {student?.studentName}
                  </span>
                </div>
              </div>
              <div className="col-span-3 flex items-center">
                <span className="text-gray-600 font-mono text-base">
                  {student?.studentsId}
                </span>
              </div>
              <div className="col-span-4 flex items-center">
                <a
                  href={`mailto:${student?.studentMail}`}
                  className="text-blue-600 hover:text-blue-700 hover:underline text-sm break-all transition-colors lg:text-xl duration-150"
                >
                  {student?.studentMail}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile/Tablet Card View */}
      <div className="lg:hidden space-y-4">
        {(filteredStudents ?? []).map((student, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                  {student?.picturePath ? (
                    <img
                      src={student.picturePath}
                      alt={student?.studentName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                      {student?.studentName?.charAt(0)?.toUpperCase()}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                    {student?.studentName}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Student #{index + 1}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 font-medium">
                  Student ID
                </span>
                <span className="text-sm font-mono font-semibold text-gray-800 bg-gray-100 px-3 py-1 rounded-md">
                  {student?.studentsId}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-sm text-gray-500 font-medium">Email</span>
                <a
                  href={`mailto:${student?.studentMail}`}
                  className="text-sm text-blue-600 hover:text-blue-700 hover:underline break-all transition-colors duration-150"
                >
                  {student?.studentMail}
                </a>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href={`mailto:${student?.studentMail}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-150"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Send Email
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {(filteredStudents ?? []).length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            {searchQuery ? "No Results Found" : "No Students Enrolled"}
          </h3>
          <p className="text-sm text-gray-500">
            {searchQuery
              ? `No students match "${searchQuery}"`
              : "There are no students enrolled in this course yet."}
          </p>
        </div>
      )}
    </div>
  );
};

export default EnrolledDetails;
