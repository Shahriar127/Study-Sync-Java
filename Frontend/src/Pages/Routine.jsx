import { BookOpen, Calendar, Clock, MapPin, User } from "lucide-react";
import { useEffect, useState } from "react";

const Routine = () => {
  const [activeTab, setActiveTab] = useState("Daily");
  const [dailyRoutine, setDailyRoutine] = useState([]);
  const [weeklyRoutine, setWeeklyRoutine] = useState([]);

  useEffect(() => {
    const dummyDaily = [
      {
        time: "8-9",
        courseCode: "CSE301",
        courseTitle: "Operating Systems",
        teacher: "Dr. A. Rahman",
        roomNo: "301",
      },
      {
        time: "9-10",
        courseCode: "CSE303",
        courseTitle: "Database Systems",
        teacher: "Ms. S. Khatun",
        roomNo: "302",
      },
      {
        time: "10-11",
        courseCode: "CSE305",
        courseTitle: "Computer Networks",
        teacher: "Mr. M. Hasan",
        roomNo: "303",
      },
      {
        time: "11-12",
        courseCode: "CSE307",
        courseTitle: "Software Engineering",
        teacher: "Ms. F. Akter",
        roomNo: "304",
      },
      {
        time: "2-3",
        courseCode: "CSE309",
        courseTitle: "Theory of Computation",
        teacher: "Dr. S. Alam",
        roomNo: "305",
      },
    ];

    const dummyWeekly = {
      Saturday: [
        {
          time: "8-9",
          courseCode: "CSE301",
          courseTitle: "Operating Systems",
          teacher: "Dr. A. Rahman",
          roomNo: "301",
        },
        {
          time: "9-10",
          courseCode: "CSE303",
          courseTitle: "Database Systems",
          teacher: "Ms. S. Khatun",
          roomNo: "302",
        },
        {
          time: "10-11",
          courseCode: "CSE305",
          courseTitle: "Computer Networks",
          teacher: "Mr. M. Hasan",
          roomNo: "303",
        },
      ],
      Sunday: [
        {
          time: "8-9",
          courseCode: "CSE307",
          courseTitle: "Software Engineering",
          teacher: "Ms. F. Akter",
          roomNo: "304",
        },
        {
          time: "11-12",
          courseCode: "CSE309",
          courseTitle: "Theory of Computation",
          teacher: "Dr. S. Alam",
          roomNo: "305",
        },
      ],
      Monday: [
        {
          time: "9-10",
          courseCode: "CSE301",
          courseTitle: "Operating Systems",
          teacher: "Dr. A. Rahman",
          roomNo: "301",
        },
        {
          time: "2-3",
          courseCode: "CSE305",
          courseTitle: "Computer Networks",
          teacher: "Mr. M. Hasan",
          roomNo: "303",
        },
      ],
      Tuesday: [
        {
          time: "10-11",
          courseCode: "CSE303",
          courseTitle: "Database Systems",
          teacher: "Ms. S. Khatun",
          roomNo: "302",
        },
        {
          time: "3-4",
          courseCode: "CSE307",
          courseTitle: "Software Engineering",
          teacher: "Ms. F. Akter",
          roomNo: "304",
        },
      ],
      Wednesday: [
        {
          time: "8-9",
          courseCode: "CSE309",
          courseTitle: "Theory of Computation",
          teacher: "Dr. S. Alam",
          roomNo: "305",
        },
        {
          time: "4-5",
          courseCode: "CSE301",
          courseTitle: "Operating Systems",
          teacher: "Dr. A. Rahman",
          roomNo: "301",
        },
      ],
    };

    setDailyRoutine(dummyDaily);
    setWeeklyRoutine(dummyWeekly);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-200">
          <div className="flex items-center justify-center gap-3">
            <Calendar className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Class Routine
            </h1>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-6">
          <div className="bg-white p-1.5 rounded-xl shadow-md border border-gray-200 inline-flex gap-2">
            <button
              className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "Daily"
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("Daily")}
            >
              Daily View
            </button>
            <button
              className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "Weekly"
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("Weekly")}
            >
              Weekly View
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          {activeTab === "Daily" && (
            <div>
              {/* Mobile View - Cards */}
              <div className="block lg:hidden p-4 space-y-4">
                {dailyRoutine.map(
                  (
                    { time, courseCode, courseTitle, teacher, roomNo },
                    index
                  ) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-indigo-600" />
                          <span className="font-bold text-lg text-indigo-700">
                            {time}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg">
                          <MapPin className="w-4 h-4 text-purple-600" />
                          <span className="font-semibold text-purple-700">
                            Room {roomNo}
                          </span>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <BookOpen className="w-4 h-4 text-gray-600" />
                          <span className="font-bold text-gray-800">
                            {courseCode}
                          </span>
                        </div>
                        <p className="text-gray-700 font-medium ml-6">
                          {courseTitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 ml-6">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 text-sm">{teacher}</span>
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Desktop View - Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Time
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          Course Details
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Teacher
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Room
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {dailyRoutine.map(
                      (
                        { time, courseCode, courseTitle, teacher, roomNo },
                        index
                      ) => (
                        <tr
                          key={index}
                          className="hover:bg-indigo-50/50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="font-bold text-indigo-700 text-lg">
                              {time}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-bold text-gray-800">
                              {courseCode}
                            </p>
                            <p className="text-gray-600 text-sm">
                              {courseTitle}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-gray-700">{teacher}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-700 px-3 py-1 rounded-lg font-semibold">
                              <MapPin className="w-3.5 h-3.5" />
                              {roomNo}
                            </span>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "Weekly" && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <tr>
                    <th className="px-4 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider sticky left-0 bg-gradient-to-r from-indigo-50 to-purple-50 z-10">
                      Day
                    </th>
                    {[
                      "8-9",
                      "9-10",
                      "10-11",
                      "11-12",
                      "Break",
                      "2-3",
                      "3-4",
                      "4-5",
                    ].map((timeSlot) => (
                      <th
                        key={timeSlot}
                        className={`px-4 py-4 text-center text-xs font-bold uppercase tracking-wider min-w-[160px] ${
                          timeSlot === "Break"
                            ? "bg-amber-100 text-amber-700"
                            : "text-gray-700"
                        }`}
                      >
                        {timeSlot === "Break" ? (
                          <div className="flex items-center justify-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            Break Time
                          </div>
                        ) : (
                          timeSlot
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"].map(
                    (day) => {
                      const classes = weeklyRoutine[day] || [];
                      return (
                        <tr
                          key={day}
                          className="hover:bg-indigo-50/30 transition-colors"
                        >
                          <td className="px-4 py-4 font-bold text-gray-800 sticky left-0 bg-white z-10 border-r border-gray-200">
                            {day}
                          </td>
                          {[
                            "8-9",
                            "9-10",
                            "10-11",
                            "11-12",
                            "Break",
                            "2-3",
                            "3-4",
                            "4-5",
                          ].map((timeSlot, idx) => {
                            if (timeSlot === "Break") {
                              return (
                                <td
                                  key={idx}
                                  className="px-4 py-4 bg-amber-50 text-center"
                                >
                                  <span className="text-amber-700 text-sm italic">
                                    Break
                                  </span>
                                </td>
                              );
                            }
                            const classAtTime = classes.find(
                              (c) => c.time === timeSlot
                            );
                            return (
                              <td key={idx} className="px-4 py-4 align-top">
                                {classAtTime ? (
                                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-3 border border-indigo-200 min-h-[120px]">
                                    <p className="font-bold text-gray-800 text-sm mb-1">
                                      {classAtTime.courseCode}
                                    </p>
                                    <p className="text-gray-700 text-xs mb-2 line-clamp-2">
                                      {classAtTime.courseTitle}
                                    </p>
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-1.5">
                                        <MapPin className="w-3 h-3 text-purple-600 flex-shrink-0" />
                                        <span className="text-xs text-gray-600">
                                          Room {classAtTime.roomNo}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        <User className="w-3 h-3 text-purple-600 flex-shrink-0" />
                                        <span className="text-xs text-gray-600 line-clamp-1">
                                          {classAtTime.teacher}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-center min-h-[120px]">
                                    <span className="text-gray-400 text-xs italic">
                                      No class
                                    </span>
                                  </div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Routine;
