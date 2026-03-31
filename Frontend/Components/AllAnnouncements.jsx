import { TfiAnnouncement } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";
const AllAnnouncements = ({ data }) => {
  const announcement = data;
  const navigate = useNavigate();
  return (
    <>
      <div
        className="flex items-center gap-3 bg-gray-300 border border-gray-400 rounded-lg p-2 cursor-pointer"
        onClick={() => navigate("/app/courses/details", { state: { data } })}
      >
        <div className="text-3xl">
          <TfiAnnouncement />
        </div>
        <div>
          <div className="text-4xl font font-semibold">{announcement.name}</div>
          <div className="text-base line-clamp-1 p-1 rounded-lg bg-gray-200">
            {announcement.description}
          </div>
        </div>
      </div>
    </>
  );
};

export default AllAnnouncements;
