import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DraftButton = ({ from }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onClick={() =>
        navigate("/app/courses/draft", {
          state: { from },
        })
      }
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-lg bg-white hover:bg-gray-50 active:bg-gray-100 border-2 border-gray-300 hover:border-gray-400 shadow-sm hover:shadow-md active:shadow-sm text-gray-700 hover:text-gray-900 font-semibold text-sm sm:text-base md:text-lg flex justify-center items-center gap-2 cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-100 w-full sm:w-auto"
    >
      {/* Icon */}
      <div
        className={`flex items-center justify-center transition-transform duration-300 ${
          isHovered ? "rotate-12" : ""
        }`}
      >
        <FaFileAlt
          className={`text-sm sm:text-base transition-colors ${
            isHovered ? "text-gray-800" : "text-gray-600"
          }`}
        />
      </div>

      {/* Text */}
      <span className="whitespace-nowrap">Draft</span>

      {/* Subtle hover effect */}
      <div
        className={`absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-gray-200/20 to-transparent transition-transform duration-700 pointer-events-none ${
          isHovered ? "translate-x-[100%]" : "translate-x-[-100%]"
        }`}
      ></div>
    </button>
  );
};

export default DraftButton;
