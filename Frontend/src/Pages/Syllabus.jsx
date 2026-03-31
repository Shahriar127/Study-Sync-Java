import { BookOpenIcon } from "@heroicons/react/24/outline";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Error from "../../Components/Error";
import Header from "../../Components/Header";
import Loading from "../../Components/Loading";
import { getCourses } from "../../Server/Axios/api";

const Syllabus = () => {
  const navigate = useNavigate();
  const {
    data: courses,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    // if the same div is clicked again → close it
    setActiveIndex(activeIndex === index ? null : index);
  };
  console.log(courses);

  const headerInfo = [
    {
      name: "First Year First Semester",
    },
    {
      name: "First Year Second Semester",
    },
    {
      name: "Second Year First Semester",
    },
    {
      name: "Second Year Second Semester",
    },
    {
      name: "Third Year First Semester",
    },
    {
      name: "Third Year Second Semester",
    },
    {
      name: "Fourth Year First Semester",
    },
    {
      name: "Fourth Year Second Semester",
    },
  ];

  const c = [
    "CSE11",
    "CSE12",
    "CSE21",
    "CSE22",
    "CSE31",
    "CSE32",
    "CSE41",
    "CSE42",
  ];

  if (isPending) return <Loading />;
  if (isError) return <Error />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpenIcon className="text-blue-600 w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                Course Syllabus
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                View course structure by semester
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <div className="space-y-3 sm:space-y-4">
          {headerInfo.map((info, index) => {
            const filteredCourses = courses.filter((course) =>
              new RegExp(`^${c[index].toLowerCase()}`).test(
                course.courseCode.toLowerCase()
              )
            );

            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <Header index={index} toggle={toggle} activeIndex={activeIndex}>
                  {info.name}
                </Header>

                <div
                  className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                    activeIndex === index ? "max-h-[2000px]" : "max-h-0"
                  }`}
                >
                  {filteredCourses.length > 0 ? (
                    <div className="bg-gray-50">
                      {/* Table Header - Hidden on mobile */}
                      <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 sm:px-6 py-3 bg-blue-50 border-b border-blue-100 text-xs sm:text-sm font-semibold text-gray-700">
                        <div className="col-span-1">#</div>
                        <div className="col-span-2">Code</div>
                        <div className="col-span-7">Course Title</div>
                        <div className="col-span-2 text-right">Credits</div>
                      </div>

                      {/* Course List */}
                      {filteredCourses.map((course, indx) => (
                        <div key={indx}>
                          {/* Desktop View */}
                          <div
                            className="hidden md:grid md:grid-cols-12 gap-4 px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 group"
                            onClick={() =>
                              navigate(
                                `/app/courses/syllabus/${course.courseCode}`,
                                { state: { courseTitle: course.courseTitle } }
                              )
                            }
                          >
                            <div className="col-span-1 text-sm text-gray-600">
                              {indx + 1}
                            </div>
                            <div className="col-span-2 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                              {course.courseCode}
                            </div>
                            <div className="col-span-7 text-sm text-gray-800">
                              {course.courseTitle}
                            </div>
                            <div className="col-span-2 text-sm text-right font-medium text-gray-700">
                              {course.credit} Credits
                            </div>
                          </div>

                          {/* Mobile View */}
                          <div
                            className="md:hidden px-4 py-3 cursor-pointer hover:bg-blue-50 transition-colors duration-200 border-b border-gray-100 last:border-0"
                            onClick={() =>
                              navigate(
                                `/app/courses/syllabus/${course.courseCode}`,
                                { state: { courseTitle: course.courseTitle } }
                              )
                            }
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">
                                  {indx + 1}
                                </span>
                                <span className="text-sm font-bold text-blue-600">
                                  {course.courseCode}
                                </span>
                              </div>
                              <span className="text-sm font-medium text-gray-700 bg-blue-50 px-2 py-1 rounded">
                                {course.credit} Credits
                              </span>
                            </div>
                            <div className="text-sm text-gray-800 leading-relaxed">
                              {course.courseTitle}
                            </div>
                          </div>

                          {/* Divider for desktop */}
                          {indx !== filteredCourses.length - 1 && (
                            <hr className="hidden md:block border-gray-200" />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 sm:px-6 py-8 text-center text-gray-500">
                      No courses available for this semester
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Syllabus;
