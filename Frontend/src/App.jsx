import { AcademicCapIcon } from "@heroicons/react/24/outline";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./SideBar";
import NotificationToast from "../Components/NotificationToast";
import NotificationBell from "../Components/NotificationBell";

function App() {
  const location = useLocation();

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("/profile")) return "Profile";
    if (path.includes("/search")) return "Smart Search";
    if (path.includes("/dashboard")) return "Dashboard";
    if (path.includes("/courses")) return "Courses";
    if (path.includes("/routine")) return "Routine";
    if (path.includes("/calender")) return "Calendar";
    if (path.includes("/ebook")) return "Books";
    if (path.includes("/questions")) return "Questions";
    if (path.includes("/notes")) return "Notes";
    if (path.includes("/faq")) return "FAQ";
    if (path.includes("/ai-tutor")) return "AI Tutor";
    return "MBSTU StudySync";
  };

  return (
    <>
      <NotificationToast />
      <div className="flex h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Sidebar - Fixed on desktop, drawer on mobile */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center w-full lg:ml-0 h-screen overflow-hidden">
        {/* Navigation Bar - Visible on all devices with responsive positioning */}
        <nav
          className={`fixed top-0 h-16 sm:h-20 bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 lg:from-purple-600 lg:via-purple-700 lg:to-indigo-700 shadow-lg z-30 flex items-center justify-between pr-2 sm:pr-4 md:pr-6 lg:pr-8 pl-14 sm:pl-16 md:pl-20 lg:pl-6 ${
            location.pathname.includes("/courses")
              ? "left-0 right-0 lg:left-28 lg:right-0 min-[1020px]:left-[21rem] min-[1020px]:right-0"
              : "left-0 right-0 lg:left-28"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="p-2 sm:p-2.5 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center">
              <AcademicCapIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-sm sm:text-base md:text-lg font-bold text-white leading-tight whitespace-nowrap">
                MBSTU StudySync
              </h1>
              <p className="text-xs sm:text-sm text-yellow-100 lg:text-purple-100 leading-tight">
                {getPageTitle()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="h-10 w-10 sm:h-11 sm:w-11 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 flex-shrink-0">
              <span className="text-white text-sm sm:text-base font-bold">
                {getPageTitle().charAt(0)}
              </span>
            </div>
          </div>
        </nav>

        {/* Content with padding to account for navbar - Responsive for all pages */}
        <div
          className={`flex-1 w-full mt-16 sm:mt-20 overflow-y-auto ${
            location.pathname.includes("/courses") ||
            location.pathname.includes("/calender") ||
            location.pathname.includes("/profile")
              ? "px-0"
              : "px-4 sm:px-6 lg:px-8"
          }`}
        >
          {location.pathname.includes("/calender") ? (
            <Outlet />
          ) : location.pathname.includes("/courses") ? (
            <Outlet />
          ) : location.pathname.includes("/profile") ? (
            <Outlet />
          ) : (
            <div className="w-full">
              <Outlet />
            </div>
          )}
        </div>
      </main>
    </div>
    </>
  );
}

export default App;
