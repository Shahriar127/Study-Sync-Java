import { FaChevronDown, FaChevronUp, FaFileCirclePlus } from "react-icons/fa6";
import { MdOutlineAssignment } from "react-icons/md";
import { TfiAnnouncement } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";
import HomeView from "./HomeView";

const HomeComponents = ({ title, data, isOpen = false, onToggle }) => {
  const navigate = useNavigate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filterData = data.filter((item) => {
    const dueDate = new Date(item.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate >= today && item.publish;
  });

  return (
    <div className="w-full">
      {/* Header Section */}
      <button
        className="w-full flex items-center justify-between bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 p-3 sm:p-4 md:p-5 rounded-xl shadow-md hover:shadow-xl cursor-pointer group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={`Toggle ${title} section`}
      >
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 select-none">
          {/* Icon */}
          <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300">
            {title === "Announcements" ? (
              <TfiAnnouncement className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white" />
            ) : (
              <MdOutlineAssignment className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white" />
            )}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base sm:text-lg md:text-xl lg:text-2xl text-white">
            {title}
          </h3>

          {/* Count Badge */}
          <span className="min-w-[28px] sm:min-w-[32px] px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white/90 text-blue-600 text-xs sm:text-sm md:text-base font-bold rounded-full shadow-sm">
            {filterData.length}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Add New Button */}
          <button
            className="p-1.5 sm:p-2 bg-white/20 hover:bg-white/30 rounded-lg backdrop-blur-sm transition-all duration-300 group/btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(
                `${
                  title === "Announcements"
                    ? "/app/courses/createannouncement"
                    : "/app/courses/createassignment"
                }`
              );
            }}
            aria-label={`Create new ${title.toLowerCase().slice(0, -1)}`}
          >
            <FaFileCirclePlus className="text-base sm:text-lg md:text-xl lg:text-2xl text-white group-hover/btn:scale-110 transition-transform duration-300" />
          </button>

          {/* Toggle Icon */}
          <div className="text-white transition-transform duration-300">
            {isOpen ? (
              <FaChevronUp className="text-base sm:text-lg md:text-xl" />
            ) : (
              <FaChevronDown className="text-base sm:text-lg md:text-xl" />
            )}
          </div>
        </div>
      </button>

      {/* Content Section */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "opacity-100 mt-3 sm:mt-4" : "opacity-0 pointer-events-none"
        }`}
        style={{
          maxHeight: isOpen ? "2000px" : "0px",
        }}
      >
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-3 sm:p-4 md:p-5 shadow-inner">
          {filterData.length > 0 ? (
            <div className="space-y-2 sm:space-y-3">
              {filterData.map((item, index) => (
                <HomeView key={index} item={item} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 sm:py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mb-4">
                {title === "Announcements" ? (
                  <TfiAnnouncement className="text-2xl sm:text-3xl text-gray-400" />
                ) : (
                  <MdOutlineAssignment className="text-2xl sm:text-3xl text-gray-400" />
                )}
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-500 font-medium">
                No {title.toLowerCase()} available
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {title === "Announcements"
                  ? "New announcements will appear here"
                  : "New assignments will appear here"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeComponents;
