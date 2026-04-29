import {
  AcademicCapIcon,
  BookOpenIcon,
  ChevronDownIcon,
  DocumentTextIcon,
  FolderIcon,
  HomeIcon,
  MegaphoneIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Courses = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const coursesInfo = [
    {
      name: "Home",
      path: "/app/courses",
      icon: HomeIcon,
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Announcements",
      path: "/app/courses/announcements",
      icon: MegaphoneIcon,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      name: "Assignments",
      path: "/app/courses/assignment",
      icon: DocumentTextIcon,
      color: "from-purple-500 to-purple-600",
    },
    // {
    //   name: "Discussions",
    //   path: null,
    //   icon: ChatBubbleLeftRightIcon,
    //   color: "from-cyan-500 to-cyan-600",
    // },
    {
      name: "Grade",
      path: "/app/courses/grades",
      icon: AcademicCapIcon,
      color: "from-green-500 to-green-600",
    },
    {
      name: "Enrolled",
      path: "/app/courses/enrolled",
      icon: UserGroupIcon,
      color: "from-pink-500 to-pink-600",
    },
    {
      name: "Files",
      path: "/app/courses/files",
      icon: FolderIcon,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      name: "Syllabus",
      path: "/app/courses/syllabus",
      icon: BookOpenIcon,
      color: "from-teal-500 to-teal-600",
    },
    // {
    //   name: "Quizzes",
    //   path: null,
    //   icon: QuestionMarkCircleIcon,
    //   color: "from-orange-500 to-orange-600",
    // },
    // {
    //   name: "Module",
    //   path: null,
    //   icon: PuzzlePieceIcon,
    //   color: "from-red-500 to-red-600",
    // },
  ];

  // Get current active menu item
  const activeItem = coursesInfo.find(
    (item) => location.pathname === item.path
  );

  return (
    <div className="lg:h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 lg:border-r border-b lg:border-b-0 border-gray-200 shadow-lg lg:overflow-y-auto">
      {/* Mobile Dropdown (below 820px) - Full width, absolutely no horizontal padding */}
      <div className="min-[820px]:hidden relative w-full z-[100]">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log("Button clicked, current state:", isOpen);
            setIsOpen(!isOpen);
          }}
          className="w-full flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-5 shadow-md cursor-pointer relative z-[100] touch-manipulation"
        >
          <div className="flex items-center gap-3">
            {activeItem?.icon && (
              <div className="p-2 bg-white/20 rounded-lg">
                <activeItem.icon className="w-6 h-6 text-white" />
              </div>
            )}
            <span className="text-lg font-bold text-white">
              {activeItem?.name || "Course Menu"}
            </span>
          </div>
          <ChevronDownIcon
            className={`w-6 h-6 text-white transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 w-full bg-white shadow-xl z-[110] border-t-2 border-blue-500">
            {coursesInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <NavLink
                  end={item.path === "/app/courses"}
                  key={index}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-6 py-4 border-b border-gray-200 transition-all duration-200 cursor-pointer w-full ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} text-white`
                        : "text-gray-700 hover:bg-gray-50"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`flex-shrink-0 p-2 rounded-lg transition-all duration-300 ${
                          isActive
                            ? "bg-white/20"
                            : `bg-gradient-to-r ${item.color} text-white`
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-medium text-base">{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        )}
      </div>

      {/* Tablet Horizontal Menu (820px - 1023px) - Full width expansion */}
      <div className="hidden min-[820px]:block lg:hidden w-full">
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 shadow-md">
          <h2 className="text-xl font-bold text-white text-center">
            Course Menu
          </h2>
        </div>
        <nav className="flex flex-1 px-2 py-3 justify-between gap-2">
          {coursesInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                end={item.path === "/app/courses"}
                key={index}
                className={({ isActive }) =>
                  `group relative flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 flex-1 ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                      : "text-gray-700 hover:bg-white hover:shadow-md hover:scale-105"
                  }`
                }
                to={item.path}
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`flex-shrink-0 p-2 rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-white/20"
                          : `bg-gradient-to-r ${item.color} text-white group-hover:scale-110`
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`font-medium text-base text-center ${
                        isActive ? "font-bold" : "group-hover:font-semibold"
                      }`}
                    >
                      {item.name}
                    </span>
                    {isActive && (
                      <div className="absolute bottom-1 right-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-white animate-pulse" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Desktop Sidebar (1024px and above) */}
      <div className="hidden lg:flex lg:flex-col lg:h-screen">
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-blue-700 p-6 shadow-md">
          <h2 className="text-2xl xl:text-3xl font-bold text-white text-center">
            Course Menu
          </h2>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {coursesInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                end={item.path === "/app/courses"}
                key={index}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                      : "text-gray-700 hover:bg-white hover:shadow-md hover:scale-105"
                  }`
                }
                to={item.path}
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`flex-shrink-0 p-2 rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-white/20"
                          : `bg-gradient-to-r ${item.color} text-white group-hover:scale-110`
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`font-medium text-lg xl:text-xl transition-all duration-300 ${
                        isActive ? "font-bold" : "group-hover:font-semibold"
                      }`}
                    >
                      {item.name}
                    </span>
                    {isActive && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white animate-pulse" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="sticky bottom-0 bg-gradient-to-r from-gray-100 to-gray-200 p-6 border-t border-gray-300">
          <p className="text-sm sm:text-base text-center text-gray-600">
            Navigate through your course sections
          </p>
        </div>
      </div>
    </div>
  );
};

export default Courses;
