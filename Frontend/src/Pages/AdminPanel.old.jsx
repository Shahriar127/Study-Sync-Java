import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  GraduationCap,
  Plus,
  Save,
  Search,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import UniqueId from "../../Components/UniqueId";
import {
  assignCourseToTeacher,
  getCourses,
  getStudentProfileInfo,
  getTeacherProfileInfo,
} from "../../Server/Axios/api";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("students");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); // 'add', 'edit', 'delete', 'assign'
  const [selectedItem, setSelectedItem] = useState(null);
  const [bulkData, setBulkData] = useState("");

  const queryClient = useQueryClient();

  // Fetch data
  const { data: students = [] } = useQuery({
    queryKey: ["students"],
    queryFn: getStudentProfileInfo,
  });

  const { data: teachers = [] } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeacherProfileInfo,
  });

  const { data: courses = [] } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  // Form states
  const [formData, setFormData] = useState({});
  const [teacherSearchQuery, setTeacherSearchQuery] = useState("");
  const [courseSearchQuery, setCourseSearchQuery] = useState("");
  const [showTeacherDropdown, setShowTeacherDropdown] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const resetForm = () => {
    setFormData({});
    setSelectedItem(null);
    setShowModal(false);
    setModalType("");
    setBulkData("");
    setTeacherSearchQuery("");
    setCourseSearchQuery("");
    setShowTeacherDropdown(false);
    setShowCourseDropdown(false);
    setSelectedTeacher(null);
    setSelectedCourse(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Filter teachers based on search query
  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.teachersName
        ?.toLowerCase()
        .includes(teacherSearchQuery.toLowerCase()) ||
      teacher.teachersId
        ?.toLowerCase()
        .includes(teacherSearchQuery.toLowerCase()) ||
      teacher.department
        ?.toLowerCase()
        .includes(teacherSearchQuery.toLowerCase())
  );

  // Filter courses based on search query
  const filteredCourses = courses.filter(
    (course) =>
      course.courseCode
        ?.toLowerCase()
        .includes(courseSearchQuery.toLowerCase()) ||
      course.courseTitle
        ?.toLowerCase()
        .includes(courseSearchQuery.toLowerCase())
  );

  // Handle assign course
  const handleAssignCourse = async () => {
    if (!selectedTeacher || !selectedCourse) {
      alert("Please select both teacher and course");
      return;
    }

    const uniqueId = UniqueId(8); // Generate 8-character unique ID

    try {
      await assignCourseToTeacher({
        uniqueId,
        teacherId: selectedTeacher.teachersId,
        courseId: selectedCourse.courseCode,
      });

      alert(
        `Course ${selectedCourse.courseCode} assigned to ${selectedTeacher.teachersName} successfully!`
      );
      setSelectedTeacher(null);
      setSelectedCourse(null);
      setTeacherSearchQuery("");
      setCourseSearchQuery("");
    } catch (error) {
      console.error("Error assigning course:", error);
      alert("Failed to assign course. Please try again.");
    }
  };

  // Generate unique ID for student/teacher
  const generateId = (type) => {
    const existingIds =
      type === "student"
        ? students.map((s) => s.id)
        : teachers.map((t) => t.id);
    return UniqueId(existingIds, 8);
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    if (item) {
      setFormData(item);
    } else {
      setFormData({});
    }
    setShowModal(true);
  };

  // Parse bulk insert data
  const parseBulkData = () => {
    try {
      const lines = bulkData.trim().split("\n");
      const data = lines.map((line) => {
        const parts = line.split(",").map((p) => p.trim());
        if (activeTab === "students") {
          return {
            id: generateId("student"),
            name: parts[0] || "",
            email: parts[1] || "",
            password: parts[2] || "123456",
            dept: parts[3] || "",
            session: parts[4] || "",
          };
        } else if (activeTab === "teachers") {
          return {
            id: generateId("teacher"),
            name: parts[0] || "",
            email: parts[1] || "",
            password: parts[2] || "123456",
            dept: parts[3] || "",
            designation: parts[4] || "",
          };
        } else if (activeTab === "courses") {
          return {
            courseCode: parts[0] || "",
            courseName: parts[1] || "",
            credit: parseFloat(parts[2]) || 3.0,
            dept: parts[3] || "",
            semester: parts[4] || "",
          };
        }
        return null;
      });
      return data.filter((d) => d !== null);
    } catch {
      alert("Error parsing bulk data. Please check the format.");
      return [];
    }
  };

  const handleBulkInsert = () => {
    const data = parseBulkData();
    if (data.length > 0) {
      // TODO: Call bulk insert API
      console.log("Bulk insert data:", data);
      alert(`${data.length} records prepared for insertion`);
      resetForm();
    }
  };

  const tabs = [
    { id: "students", label: "Students", icon: <Users className="w-5 h-5" /> },
    {
      id: "teachers",
      label: "Teachers",
      icon: <GraduationCap className="w-5 h-5" />,
    },
    { id: "courses", label: "Courses", icon: <BookOpen className="w-5 h-5" /> },
    {
      id: "assign",
      label: "Assign Course",
      icon: <UserCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Panel</h1>
          <p className="text-gray-600">
            Manage students, teachers, courses, and assignments
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-6">
          <div className="flex flex-wrap gap-2 p-4 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="p-6">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => openModal("add")}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-md transition-all"
              >
                <Plus className="w-5 h-5" />
                Add New
              </button>
              <button
                onClick={() => openModal("bulk")}
                className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium shadow-md transition-all"
              >
                <Upload className="w-5 h-5" />
                Bulk Insert
              </button>
            </div>

            {/* Students Tab */}
            {activeTab === "students" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        ID
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Department
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Session
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr
                        key={student.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-sm text-gray-800">
                          {student.id}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-800">
                          {student.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {student.email}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {student.dept}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {student.session}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => openModal("edit", student)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => openModal("delete", student)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Teachers Tab */}
            {activeTab === "teachers" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        ID
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Department
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Designation
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {teachers.map((teacher) => (
                      <tr
                        key={teacher.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-sm text-gray-800">
                          {teacher.id}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-800">
                          {teacher.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {teacher.email}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {teacher.dept}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {teacher.designation}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => openModal("edit", teacher)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => openModal("delete", teacher)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Courses Tab */}
            {activeTab === "courses" && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Course Code
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Course Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Credit
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr
                        key={course.courseCode}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-sm text-gray-800 font-medium">
                          {course.courseCode}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-800">
                          {course.courseTitle}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {course.credit}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => openModal("edit", course)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => openModal("delete", course)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Assign Course Tab */}
            {activeTab === "assign" && (
              <div className="max-w-2xl mx-auto">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Assign Course to Teacher
                  </h3>
                  <div className="space-y-6">
                    {/* Teacher Selection with Search */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Teacher
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={
                            selectedTeacher
                              ? `${selectedTeacher.teachersName} (${selectedTeacher.teachersId})`
                              : teacherSearchQuery
                          }
                          onChange={(e) => {
                            setTeacherSearchQuery(e.target.value);
                            setSelectedTeacher(null);
                            setShowTeacherDropdown(true);
                          }}
                          onFocus={() => setShowTeacherDropdown(true)}
                          placeholder="Search by name, ID or department..."
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {selectedTeacher && (
                          <button
                            onClick={() => {
                              setSelectedTeacher(null);
                              setTeacherSearchQuery("");
                            }}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          >
                            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                          </button>
                        )}
                      </div>

                      {/* Teacher Dropdown */}
                      {showTeacherDropdown &&
                        !selectedTeacher &&
                        teacherSearchQuery && (
                          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {filteredTeachers.length > 0 ? (
                              filteredTeachers.map((teacher) => (
                                <button
                                  key={teacher.teachersId}
                                  onClick={() => {
                                    setSelectedTeacher(teacher);
                                    setTeacherSearchQuery("");
                                    setShowTeacherDropdown(false);
                                  }}
                                  className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
                                >
                                  <div className="font-medium text-gray-800">
                                    {teacher.teachersName}
                                  </div>
                                  <div className="text-sm text-gray-600">
                                    ID: {teacher.teachersId} • Department:{" "}
                                    {teacher.department}
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-sm text-gray-500">
                                No teachers found
                              </div>
                            )}
                          </div>
                        )}

                      {/* Selected Teacher Display */}
                      {selectedTeacher && (
                        <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-800">
                                {selectedTeacher.teachersName}
                              </div>
                              <div className="text-sm text-gray-600">
                                ID: {selectedTeacher.teachersId} • Dept:{" "}
                                {selectedTeacher.department}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Course Selection with Search */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Course
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={
                            selectedCourse
                              ? `${selectedCourse.courseCode} - ${selectedCourse.courseTitle}`
                              : courseSearchQuery
                          }
                          onChange={(e) => {
                            setCourseSearchQuery(e.target.value);
                            setSelectedCourse(null);
                            setShowCourseDropdown(true);
                          }}
                          onFocus={() => setShowCourseDropdown(true)}
                          placeholder="Search by course code or title..."
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {selectedCourse && (
                          <button
                            onClick={() => {
                              setSelectedCourse(null);
                              setCourseSearchQuery("");
                            }}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          >
                            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                          </button>
                        )}
                      </div>

                      {/* Course Dropdown */}
                      {showCourseDropdown &&
                        !selectedCourse &&
                        courseSearchQuery && (
                          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {filteredCourses.length > 0 ? (
                              filteredCourses.map((course) => (
                                <button
                                  key={course.courseCode}
                                  onClick={() => {
                                    setSelectedCourse(course);
                                    setCourseSearchQuery("");
                                    setShowCourseDropdown(false);
                                  }}
                                  className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
                                >
                                  <div className="font-medium text-gray-800">
                                    {course.courseCode} - {course.courseTitle}
                                  </div>
                                  <div className="text-sm text-gray-600">
                                    Credit: {course.credit}
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-sm text-gray-500">
                                No courses found
                              </div>
                            )}
                          </div>
                        )}

                      {/* Selected Course Display */}
                      {selectedCourse && (
                        <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-800">
                                {selectedCourse.courseCode} -{" "}
                                {selectedCourse.courseTitle}
                              </div>
                              <div className="text-sm text-gray-600">
                                Credit: {selectedCourse.credit}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Assign Button */}
                    <button
                      onClick={handleAssignCourse}
                      disabled={!selectedTeacher || !selectedCourse}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      <UserCheck className="w-5 h-5" />
                      Assign Course
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {modalType === "add" && `Add New ${activeTab.slice(0, -1)}`}
                {modalType === "edit" && `Edit ${activeTab.slice(0, -1)}`}
                {modalType === "delete" && `Delete ${activeTab.slice(0, -1)}`}
                {modalType === "bulk" && `Bulk Insert ${activeTab}`}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {modalType === "bulk" ? (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Enter data in CSV format (one entry per line):
                    <br />
                    {activeTab === "students" &&
                      "Format: Name, Email, Password, Department, Session"}
                    {activeTab === "teachers" &&
                      "Format: Name, Email, Password, Department, Designation"}
                    {activeTab === "courses" &&
                      "Format: CourseCode, CourseName, Credit, Department, Semester"}
                  </p>
                  <textarea
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                    rows={10}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                    placeholder="John Doe, john@example.com, password123, CSE, 2021-22"
                  />
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleBulkInsert}
                      className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all"
                    >
                      Insert All
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : modalType === "delete" ? (
                <div>
                  <p className="text-gray-700 mb-6">
                    Are you sure you want to delete this item? This action
                    cannot be undone.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-700">
                      <strong>ID:</strong>{" "}
                      {selectedItem?.id || selectedItem?.courseCode}
                      <br />
                      <strong>Name:</strong>{" "}
                      {selectedItem?.name || selectedItem?.courseName}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        // TODO: Call delete API
                        console.log("Deleting:", selectedItem);
                        alert("Item deleted successfully");
                        resetForm();
                        queryClient.invalidateQueries([activeTab]);
                      }}
                      className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all"
                    >
                      Delete
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Add/Edit Forms */}
                  {activeTab === "students" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Student ID
                        </label>
                        <input
                          type="text"
                          name="id"
                          value={formData.id || ""}
                          onChange={handleInputChange}
                          disabled={modalType === "edit"}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                          placeholder={
                            modalType === "add" ? "Auto-generated" : formData.id
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Password
                        </label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Department
                          </label>
                          <input
                            type="text"
                            name="dept"
                            value={formData.dept || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Session
                          </label>
                          <input
                            type="text"
                            name="session"
                            value={formData.session || ""}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "teachers" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Teacher ID
                        </label>
                        <input
                          type="text"
                          name="id"
                          value={formData.id || ""}
                          onChange={handleInputChange}
                          disabled={modalType === "edit"}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                          placeholder={
                            modalType === "add" ? "Auto-generated" : formData.id
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Password
                        </label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Department
                        </label>
                        <input
                          type="text"
                          name="dept"
                          value={formData.dept || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === "courses" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Code
                        </label>
                        <input
                          type="text"
                          name="courseCode"
                          value={formData.courseCode || ""}
                          onChange={handleInputChange}
                          disabled={modalType === "edit"}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Name
                        </label>
                        <input
                          type="text"
                          name="courseName"
                          value={formData.courseName || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Credit
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          name="credit"
                          value={formData.credit || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => {
                        if (modalType === "add") {
                          // Generate ID if adding student/teacher
                          if (
                            activeTab === "students" ||
                            activeTab === "teachers"
                          ) {
                            formData.id = generateId(
                              activeTab === "students" ? "student" : "teacher"
                            );
                          }
                        }
                        // TODO: Call create/update API
                        console.log(
                          `${modalType === "add" ? "Creating" : "Updating"}:`,
                          formData
                        );
                        alert(
                          `${activeTab.slice(0, -1)} ${
                            modalType === "add" ? "created" : "updated"
                          } successfully`
                        );
                        resetForm();
                        queryClient.invalidateQueries([activeTab]);
                      }}
                      className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
                    >
                      {modalType === "add" ? "Create" : "Update"}
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
