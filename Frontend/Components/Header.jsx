import { ChevronDownIcon } from "@heroicons/react/24/outline";
import "../Styles/Card.scss";

const Header = (props) => {
  const { children, toggle, index, activeIndex } = props;
  const isActive = activeIndex === index;

  return (
    <div
      onClick={() => toggle(index)}
      className={`px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg md:text-xl font-semibold select-none cursor-pointer flex justify-between items-center transition-all duration-300 ${
        isActive
          ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className={`text-sm sm:text-base font-bold px-3 py-2 rounded ${
            isActive ? "bg-white/20" : "bg-blue-100 text-blue-600"
          }`}
        >
          Year {Math.floor(index / 2) + 1} - Sem {(index % 2) + 1}
        </span>
        <span>{children}</span>
      </div>
      <div
        className={`w-10 h-10 sm:w-11 sm:h-11 flex justify-center items-center rounded-lg transition-all duration-300 ${
          isActive ? "bg-white/20 rotate-180" : "bg-blue-100 hover:bg-blue-200"
        }`}
      >
        <ChevronDownIcon
          className={`w-6 h-6 transition-all duration-300 ${
            isActive ? "text-white" : "text-blue-600"
          }`}
        />
      </div>
    </div>
  );
};

export default Header;
