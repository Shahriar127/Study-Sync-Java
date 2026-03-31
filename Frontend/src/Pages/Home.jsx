import { HomeIcon } from "@heroicons/react/24/outline";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useSelector } from "react-redux";
import Error from "../../Components/Error";
import HomeComponents from "../../Components/HomeComponents";
import HomeEnroll from "../../Components/HomeEnroll";
import HomeGrade from "../../Components/HomeGrade";
import Loading from "../../Components/Loading";
import Search from "../../Components/Search";
import {
  getAllAnnouncements,
  getAllAssignments,
  getAnnouncements,
  getAssignments,
  studentEnrolledCourses,
} from "../../Server/Axios/api";

const Home = () => {
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;
  const isTeacher = user.role !== 0;
  const [openSection, setOpenSection] = useState(null);
  const {
    data: assignments,
    isPending: assignmentsPending,
    isError: assignmentsError,
  } = useQuery({
    queryKey: ["assignments"],
    queryFn: isTeacher ? () => getAssignments(id) : getAllAssignments,
  });
  const {
    data: announcements,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["announcements"],
    queryFn: isTeacher ? () => getAnnouncements(id) : getAllAnnouncements,
  });

  const {
    data: enrollCourseByStudent,
    isPending: P,
    isError: e,
  } = useQuery({
    queryKey: ["student-enroll", id],
    queryFn: () => studentEnrolledCourses(id),
  });

  console.log(enrollCourseByStudent);
  console.log(announcements);

  const matchCourses = (list) =>
    isTeacher
      ? list || []
      : (list || []).filter((item) =>
          (enrollCourseByStudent || []).some(
            (course) => course.courseId === item.courseCode
          )
        );

  const finalAssignments = matchCourses(assignments);
  const finalAnnouncements = matchCourses(announcements);

  console.log(finalAnnouncements);

//   if (isPending || assignmentsPending || P) return <Loading />;
//   if (isError || assignmentsError || e) return <Error />;
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Title */}
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <HomeIcon className="text-blue-600 text-xl sm:text-2xl" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Course Home
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {isTeacher
                    ? "View and manage your course assignments and announcements"
                    : "Stay updated with your course assignments, announcements, and grades"}
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row justify-between gap-2">
            <div className="w-full">
              <Search />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8">
          {/* Assignments Section */}
          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6">
            <HomeComponents
              title="Assignments"
              data={finalAssignments}
              isOpen={openSection === "assignments"}
              onToggle={() =>
                setOpenSection(
                  openSection === "assignments" ? null : "assignments"
                )
              }
            />
          </div>

          {/* Announcements Section */}
          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6">
            <HomeComponents
              title="Announcements"
              data={finalAnnouncements}
              isOpen={openSection === "announcements"}
              onToggle={() =>
                setOpenSection(
                  openSection === "announcements" ? null : "announcements"
                )
              }
            />
          </div>

          {/* Student Only Sections */}
          {!isTeacher && (
            <>
              {/* Grades Section */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6">
                <HomeGrade
                  isOpen={openSection === "grades"}
                  onToggle={() =>
                    setOpenSection(openSection === "grades" ? null : "grades")
                  }
                />
              </div>

              {/* Enrolled Courses Section */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6">
                <HomeEnroll
                  data={enrollCourseByStudent}
                  isOpen={openSection === "enrolled"}
                  onToggle={() =>
                    setOpenSection(
                      openSection === "enrolled" ? null : "enrolled"
                    )
                  }
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default Home;
