import { useState } from "react";
import styles from "../Styles/Sidebar.module.scss";
import MBSTU_LOGO from "./assets/images/MBSTU_Logo.png";

import {
  AcademicCapIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  BookOpenIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  HomeIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  UserCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const user = useSelector((state) => state.logIn.user);
  const id = user.role === 0 ? user.studentsId : user.teachersId;

  const sideBarInfo = [
    {
      name: "Profile",
      icon: <UserCircleIcon />,
      path: "/app/profile",
      show: true,
    },
    {
      name: "Smart Search",
      icon: <MagnifyingGlassIcon />,
      path: "/app/search",
      show: true,
    },
    {
      name: "AI Tutor",
      icon: <ChatBubbleLeftRightIcon />,
      path: "/app/ai-tutor",
      show: true,
    },
    {
      name: "Dashboard",
      icon: <HomeIcon />,
      path: "/app/dashboard",
      show: user.role !== 0,
    },
    {
      name: "Courses",
      icon: <AcademicCapIcon />,
      path: "/app/courses",
      show: true,
    },
    { name: "Routine", icon: <ClockIcon />, path: "/app/routine", show: true },
    {
      name: "Calendar",
      icon: <CalendarDaysIcon />,
      path: "/app/calender",
      show: true,
    },
    { name: "Books", icon: <BookOpenIcon />, path: "/app/ebook", show: true },
    {
      name: "Questions",
      icon: <QuestionMarkCircleIcon />,
      path: "/app/questions",
      show: user.role === 0,
    },
    {
      name: "Notes",
      icon: <DocumentTextIcon />,
      path: "/app/notes",
      show: user.role === 0,
    },
    {
      name: "FAQ",
      icon: <InformationCircleIcon />,
      path: "/app/faq",
      show: true,
    },
    {
      name: "Admin Panel",
      icon: <Cog6ToothIcon />,
      path: "/app/admin",
      show: user.role !== 0 ,
    },
  ];

  return (
    <>
      <button
        onClick={toggleDrawer}
        className="lg:hidden fixed top-3 sm:top-4 left-3 sm:left-4 z-50 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
      >
        {isDrawerOpen ? (
          <XMarkIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        ) : (
          <Bars3Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        )}
      </button>

      {isDrawerOpen && (
        <div
          onClick={toggleDrawer}
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        />
      )}

      <div className="relative h-screen">
        <div
          className={`${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:relative flex flex-col bg-gradient-to-b from-yellow-500 via-yellow-600 to-yellow-700 h-screen w-64 lg:w-28 items-center shadow-2xl text-white z-40 transition-all duration-300 overflow-hidden`}
        >
          <div className="p-3 border-b border-amber-400/30 w-full flex justify-center backdrop-blur-sm bg-white/5 shrink-0">
            <div className="group relative">
              <a
                href="https://mbstu.ac.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="block transform transition-transform duration-300 hover:scale-110 hover:rotate-3"
                onClick={() => setIsDrawerOpen(false)}
              >
                <div
                  className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border-2 border-white/20 shadow-lg"
                  style={{
                    backgroundImage: `url(${MBSTU_LOGO})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              </a>
            </div>
          </div>

          <div className="flex-1 w-full flex flex-col items-center justify-center py-2 gap-2">
            {sideBarInfo
              .filter((item) => item.show)
              .map((item, index) => (
                <div
                  key={index}
                  className="group relative w-full px-4 lg:px-0 flex lg:justify-center"
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setIsDrawerOpen(false)}
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? `${styles.active} bg-white/25 border-2 border-white/40 shadow-2xl scale-105`
                          : "hover:bg-white/10 border-2 border-transparent hover:scale-105"
                      } flex items-center lg:justify-center gap-3 lg:gap-0 w-full lg:w-20 h-11 lg:h-14 px-3 lg:px-0 rounded-lg transition-all duration-300 backdrop-blur-sm`
                    }
                  >
                    <span className="w-6 h-6 lg:w-7 lg:h-7 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-6">
                      {item.icon}
                    </span>
                    <span className="lg:hidden text-sm font-medium">
                      {item.name}
                    </span>
                  </NavLink>
                </div>
              ))}
          </div>

          <div className="group relative w-full px-3 lg:px-0 shrink-0 flex lg:justify-center pb-3 pt-3 border-t border-amber-400/20">
            <button
              onClick={() => {
                setIsDrawerOpen(false);
                if (window.confirm("Do you want to Logout?")) {
                  navigate("/", { replace: true });
                }
              }}
              className="w-full lg:w-20 h-11 lg:h-14 flex items-center lg:justify-center gap-3 lg:gap-0 px-3 lg:px-0 transition-all duration-300 cursor-pointer hover:bg-red-500/20 rounded-lg hover:scale-105 border-2 border-transparent hover:border-red-400/50"
            >
              <ArrowRightOnRectangleIcon className="w-6 h-6 lg:w-6 lg:h-6 text-white group-hover:text-red-300 transition-all duration-300 shrink-0 group-hover:translate-x-1" />
              <span
                className="lg:hidden text-sm font-medium"
                onClick={() => {}}
              >
                Log out
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
