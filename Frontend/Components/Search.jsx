import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch, useSelector } from "react-redux";
import { setValue } from "../Redux/searchValueSlice";

const Search = () => {
  const value = useSelector((state) => state.search.value);
  const dispatch = useDispatch();

  const handleClear = () => {
    dispatch(setValue(""));
  };

  return (
    <div className="w-full relative group">
      {/* Search Icon */}
      <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-focus-within:text-blue-600 transition-colors duration-200" />
      </div>

      {/* Input Field */}
      <input
        type="search"
        id="search"
        name="search"
        value={value}
        onChange={(e) => dispatch(setValue(e.target.value))}
        placeholder="Search by name, course title, or course code..."
        className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 md:py-3.5 text-sm sm:text-base md:text-lg border-2 border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 placeholder:text-gray-400 placeholder:text-sm sm:placeholder:text-base"
      />

      {/* Clear Button */}
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors duration-200 group/clear"
          aria-label="Clear search"
        >
          <XMarkIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover/clear:text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default Search;
