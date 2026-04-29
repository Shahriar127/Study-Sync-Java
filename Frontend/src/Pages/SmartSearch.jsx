import { useSelector } from "react-redux";
import ProfileInfo from "../../Components/ProfileInfo";

const SmartSearch = () => {
  // Get search value from Redux store if needed
  const searchValue = useSelector((state) => state.search?.value || "");

  return (
    <div className="min-h-screen">
      <ProfileInfo externalSearchValue={searchValue} />
    </div>
  );
};

export default SmartSearch;
