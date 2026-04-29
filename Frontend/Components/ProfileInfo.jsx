import { useQuery } from "@tanstack/react-query";
import { GraduationCap, Search, User } from "lucide-react";
import { useState } from "react";
import {
  getStudentProfileInfo,
  getTeacherProfileInfo,
} from "../Server/Axios/api";
import Error from "./Error";
import Loading from "./Loading";
import ProfileCard from "./ProfileCard";

const ProfileInfo = () => {
  const [searchValue, setSearchValue] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // 'all', 'students', 'teachers'

  // Sample data

  const {
    data: teacherInfo,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["teacher-info"],
    queryFn: getTeacherProfileInfo,
  });
  const {
    data: studentInfo,
    isPending: P,
    isError: E,
  } = useQuery({
    queryKey: ["student-info"],
    queryFn: getStudentProfileInfo,
  });

  // Check loading and error states first
//   if (p || P) return <Loading />;
//   if (e || E) return <Error />;

  // Check if data exists before using it
  if (!studentInfo || !teacherInfo) return <Loading />;

  // Filter by search
  const filteredStudents = searchValue
    ? studentInfo.filter(
        (item) =>
          item.studentName.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.studentsId.toLowerCase().includes(searchValue.toLowerCase())
      )
    : studentInfo;

  const filteredTeachers = searchValue
    ? teacherInfo.filter(
        (item) =>
          item.teachersName.toLowerCase().includes(searchValue.toLowerCase()) ||
          item.teachersId.toLowerCase().includes(searchValue.toLowerCase())
      )
    : teacherInfo;

  // Determine what to display based on active tab
  const getDisplayData = () => {
    if (activeTab === "students")
      return { students: filteredStudents, teachers: [] };
    if (activeTab === "teachers")
      return { students: [], teachers: filteredTeachers };
    return { students: filteredStudents, teachers: filteredTeachers };
  };

  const { students, teachers } = getDisplayData();
  const totalResults = students.length + teachers.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* Header Section */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Profile Directory
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Browse student and faculty profiles
              </p>
            </div>

            {/* Stats Badge */}
            <div className="flex gap-3 self-start sm:self-auto">
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-200">
                <p className="text-xs text-gray-500 mb-0.5">Students</p>
                <p className="text-lg font-bold text-blue-600">
                  {studentInfo.length}
                </p>
              </div>
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-200">
                <p className="text-xs text-gray-500 mb-0.5">Faculty</p>
                <p className="text-lg font-bold text-purple-600">
                  {teacherInfo.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-gray-200 w-fit">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                activeTab === "all"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab("students")}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                activeTab === "students"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Students
            </button>
            <button
              onClick={() => setActiveTab("teachers")}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                activeTab === "teachers"
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <User className="w-4 h-4" />
              Faculty
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm hover:shadow-md text-sm"
            />
            {searchValue && (
              <button
                onClick={() => setSearchValue("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-5 h-5"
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

        {/* Students Section */}
        {students.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Students</h2>
              </div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                {students.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {students.map((item) => (
                <ProfileCard key={item.studentsId} info={item} />
              ))}
            </div>
          </div>
        )}

        {/* Teachers Section */}
        {teachers.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <User className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Faculty Members
                </h2>
              </div>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                {teachers.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {teachers.map((item) => (
                <ProfileCard key={item.teachersId} info={item} />
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {totalResults === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg font-medium">
              No profiles found
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileInfo;
