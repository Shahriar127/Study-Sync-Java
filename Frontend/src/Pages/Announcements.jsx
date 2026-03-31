import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { TfiAnnouncement } from "react-icons/tfi";
import { useDispatch, useSelector } from "react-redux";
import AllAssignments from "../../Components/AllAssignments";
import AssignmentButton from "../../Components/AssignmentButton";
import DraftButton from "../../Components/DraftButton";
import Search from "../../Components/Search";
import { setValue } from "../../Redux/searchValueSlice";
import {
  getAllAnnouncements,
  getAnnouncements,
  studentEnrolledCourses,
} from "../../Server/Axios/api";

const Announcements = () => {
  const user = useSelector((state) => state.logIn.user);
  const id = user?.role === 0 ? user?.studentsId : user?.teachersId;
  const isTeacher = user?.role !== 0;
  const searchValue = useSelector((state) => state.search.value.toLowerCase());
  const dispatch = useDispatch();

  const {
    data: announcements,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["announcements"],
    queryFn: isTeacher ? () => getAnnouncements(id) : getAllAnnouncements,
  });

  const {
    data: enrolledCourses,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["student-enroll", id],
    queryFn: () => studentEnrolledCourses(id),
  });

  useEffect(() => {
    dispatch(setValue(""));
    return () => dispatch(setValue(""));
  }, [dispatch]);

  const filteredAnnouncements = (announcements ?? [])
    .filter((item) => item?.publish)
    .filter(
      (item) =>
        !searchValue ||
        item?.name?.toLowerCase().includes(searchValue) ||
        item?.courseCode?.toLowerCase().includes(searchValue) ||
        item?.courseTitle?.toLowerCase().includes(searchValue)
    )
    .filter(
      (item) =>
        isTeacher ||
        (enrolledCourses ?? []).some(
          (course) => course?.courseId === item?.courseCode
        )
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <TfiAnnouncement className="text-blue-600 text-xl sm:text-2xl" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Announcements
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {filteredAnnouncements.length}{" "}
                  {filteredAnnouncements.length === 1
                    ? "announcement"
                    : "announcements"}{" "}
                  found
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-2">
            <div className="w-full">
              <Search />
            </div>
            {isTeacher && <AssignmentButton name="Announcement" />}
            {isTeacher && (
              <DraftButton from="/app/courses/createannouncement" />
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {filteredAnnouncements.length > 0 ? (
          <div className="space-y-3 sm:space-y-4">
            {filteredAnnouncements.map((item) => (
              <AllAssignments
                key={item?.id}
                data={item}
                isAnnouncements={true}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 sm:p-16 md:p-20 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TfiAnnouncement className="text-gray-400 text-3xl sm:text-4xl" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                No Announcements Available
              </h3>
              <p className="text-sm sm:text-base text-gray-500 mb-6">
                {searchValue
                  ? "No announcements match your search criteria. Try adjusting your search terms."
                  : isTeacher
                  ? "You haven't created any announcements yet. Click the button above to create your first announcement."
                  : "There are no announcements available at the moment. Check back later for updates."}
              </p>
              {isTeacher && !searchValue && (
                <div className="flex justify-center">
                  <AssignmentButton
                    name="announcement"
                    from="/app/courses/createannouncement"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
