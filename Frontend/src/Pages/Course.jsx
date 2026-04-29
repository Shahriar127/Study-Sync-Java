import { Outlet } from "react-router-dom";
import Courses from "../Sidebar/Courses/Courses";

const Course = () => {
  return (
    <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* Sidebar/Top Menu - Full width on mobile/tablet, below navbar on large screens */}
      <div className="w-full lg:w-64 xl:w-72 flex-shrink-0 h-auto lg:h-full lg:overflow-y-auto z-20 p-0 m-0 min-[1020px]:fixed min-[1020px]:left-28 min-[1020px]:top-20 min-[1020px]:h-[calc(100vh-5rem)] min-[1020px]:z-40">
        <Courses />
      </div>

      {/* Main Content Area - positioned below navbar on large screens */}
      <div className="flex-1 h-full overflow-y-auto min-[1020px]:ml-72 min-[1020px]:mt-0">
        <div className="min-h-full bg-white/50 backdrop-blur-sm lg:bg-transparent">
          {/* Content wrapper with minimal top spacing */}
          <div className="w-full pb-4 sm:pb-6 lg:pb-8 min-[1020px]:pt-0 min-[1020px]:pb-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;
