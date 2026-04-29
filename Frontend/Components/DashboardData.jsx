import { useQuery } from "@tanstack/react-query";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Megaphone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { getAnnouncements, getAssignments } from "../Server/Axios/api";
import Error from "./Error";
import Loading from "./Loading";

const DashboardData = () => {
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const [showAssignments, setShowAssignments] = useState(false);

  const [announceMaxHeight, setAnnounceMaxHeight] = useState("0px");
  const [assignmentsMaxHeight, setAssignmentsMaxHeight] = useState("0px");

  const announceRef = useRef(null);
  const assignmentsRef = useRef(null);
  const user = useSelector((state) => state.logIn.user);

  const id = user.role === 0 ? user.studentsId : user.teachersId;

  const {
    data: announcements,
    isPending: p,
    isError: e1,
  } = useQuery({
    queryKey: ["announcements"],
    queryFn: () => getAnnouncements(id),
  });

  const {
    data: assignments,
    isPending: l,
    isError: e2,
  } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAssignments(id),
  });

  const numAnnounce = announcements?.length ?? 0;
  const numAssignment = assignments?.length ?? 0;

  // ONLY for announcements - completely separate
  useEffect(() => {
    console.log(
      "Announcements useEffect triggered - showAnnouncements:",
      showAnnouncements
    );

    const timer = setTimeout(() => {
      if (announceRef.current) {
        const newHeight = showAnnouncements
          ? announceRef.current.scrollHeight
          : 0;
        console.log("Setting announcements height to:", newHeight);
        setAnnounceMaxHeight(`${newHeight}px`);
      } else {
        setAnnounceMaxHeight("0px");
      }
    }, 10);

    return () => clearTimeout(timer);
  }, [showAnnouncements]);

  // ONLY for assignments - completely separate
  useEffect(() => {
    console.log(
      "Assignments useEffect triggered - showAssignments:",
      showAssignments
    );

    const timer = setTimeout(() => {
      if (assignmentsRef.current) {
        const newHeight = showAssignments
          ? assignmentsRef.current.scrollHeight
          : 0;
        console.log("Setting assignments height to:", newHeight);
        setAssignmentsMaxHeight(`${newHeight}px`);
      } else {
        setAssignmentsMaxHeight("0px");
      }
    }, 10);

    return () => clearTimeout(timer);
  }, [showAssignments]);

  // Simple toggle handlers - don't close the other section
  const toggleAnnouncements = () => {
    setShowAnnouncements(!showAnnouncements);
  };

  const toggleAssignments = () => {
    setShowAssignments(!showAssignments);
  };

//   if (p || l) return <Loading />;
//   if (e1 || e2) return <Error />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* ==================== ANNOUNCEMENTS ==================== */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-5 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Megaphone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                  Announcements
                </h2>
                <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
                  {numAnnounce} new {numAnnounce === 1 ? "item" : "items"}
                </p>
              </div>
            </div>

            <button
              onClick={toggleAnnouncements}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all text-white text-xs sm:text-sm font-semibold"
            >
              <span className="hidden sm:inline">
                {showAnnouncements ? "Show less" : "Show more"}
              </span>
              {showAnnouncements ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div
          ref={announceRef}
          style={{
            maxHeight: announceMaxHeight,
            overflow: "hidden",
            transition: "max-height 0.5s ease",
          }}
        >
          <div className="px-5 sm:px-6 py-4 sm:py-5">
            {announcements && announcements.length > 0 ? (
              <ul className="space-y-3">
                {announcements.map((a, idx) => (
                  <li
                    key={a.id ?? idx}
                    className="flex items-start gap-3 p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:border-blue-300 transition-all group"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mt-0.5">
                      <Megaphone className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-blue-700 transition-colors">
                        {a.title ||
                          a.name ||
                          a.announcement ||
                          `Announcement ${idx + 1}`}
                      </p>
                      {a.date && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          {a.date}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Megaphone className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No announcements found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== ASSIGNMENTS ==================== */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-5 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                  Assignments
                </h2>
                <p className="text-xs sm:text-sm text-purple-100 mt-0.5">
                  {numAssignment} pending{" "}
                  {numAssignment === 1 ? "task" : "tasks"}
                </p>
              </div>
            </div>

            <button
              onClick={toggleAssignments}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all text-white text-xs sm:text-sm font-semibold"
            >
              <span className="hidden sm:inline">
                {showAssignments ? "Show less" : "Show more"}
              </span>
              {showAssignments ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div
          ref={assignmentsRef}
          style={{
            maxHeight: assignmentsMaxHeight,
            overflow: "hidden",
            transition: "max-height 0.5s ease",
          }}
        >
          <div className="px-5 sm:px-6 py-4 sm:py-5">
            {assignments && assignments.length > 0 ? (
              <ul className="space-y-3">
                {assignments.map((a, idx) => (
                  <li
                    key={a.id ?? idx}
                    className="flex items-start gap-3 p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all group"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mt-0.5">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                        {a.title ||
                          a.name ||
                          a.assignment ||
                          `Assignment ${idx + 1}`}
                      </p>
                      {a.dueDate && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          Due: {a.dueDate}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No assignments found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardData;
