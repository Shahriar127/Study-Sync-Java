import React from "react";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AssignmentButton = ({ name }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      className="relative px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:from-blue-800 active:to-blue-900 border border-blue-700 shadow-md hover:shadow-lg active:shadow-sm text-white font-semibold text-sm sm:text-base md:text-lg flex justify-center items-center gap-2 cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-100 w-full sm:w-auto"
      onClick={() => navigate(`/app/courses/create${name.toLowerCase()}`)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon with animation */}
      <div
        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 ${
          isHovered ? "rotate-90" : ""
        }`}
      >
        <FaPlus className="text-xs sm:text-sm" />
      </div>

      {/* Text */}
      <span className="whitespace-nowrap">{name}</span>

      {/* Shine effect on hover */}
      <div
        className={`absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 pointer-events-none ${
          isHovered ? "translate-x-[100%]" : "translate-x-[-100%]"
        }`}
      ></div>
    </button>
  );
};

export default AssignmentButton;
