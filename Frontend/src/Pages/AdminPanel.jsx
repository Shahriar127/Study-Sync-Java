import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  FileText,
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
  adminCreateUser,
  assignCourseToTeacher,
  bulkCreateCourses,
  bulkCreateStudents,
  bulkCreateSyllabus,
  bulkCreateTeachers,
  createCourse,
  createSyllabus,
  deleteCourse,
  deleteStudent,
  deleteSyllabus,
  deleteTeacher,
  getCourses,
  getStudentProfileInfo,
  getSyllabus,
  getTeacherProfileInfo,
  updateCourse,
  updateStudent,
  updateSyllabus,
  updateTeacher,
} from "../../Server/Axios/api";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("students");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); // 'add', 'edit', 'delete', 'bulk'
  const [selectedItem, setSelectedItem] = useState(null);
  const [bulkData, setBulkData] = useState("");

  const queryClient = useQueryClient();

  // Fetch data
  const { data: students = [], isLoading: loadingStudents } = useQuery({
    queryKey: ["students"],
    queryFn: getStudentProfileInfo,
  });

  const { data: teachers = [], isLoading: loadingTeachers } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeacherProfileInfo,
  });

  const { data: courses = [], isLoading: loadingCourses } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const { data: syllabusList = [], isLoading: loadingSyllabus } = useQuery({
    queryKey: ["syllabus"],
    queryFn: getSyllabus,
  });

  // Form states
  const [formData, setFormData] = useState({});
  const [teacherSearchQuery, setTeacherSearchQuery] = useState("");
  const [courseSearchQuery, setCourseSearchQuery] = useState("");
  const [showTeacherDropdown, setShowTeacherDropdown] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Mutations

  const updateStudentMutation = useMutation({
    mutationFn: ({ id, data }) => updateStudent({ id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]);
      alert("Student updated successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error updating student: " + error.message);
    },
  });

  const deleteStudentMutation = useMutation({
    mutationFn: deleteStudent,
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]);
      alert("Student deleted successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error deleting student: " + error.message);
    },
  });

  const bulkCreateStudentsMutation = useMutation({
    mutationFn: bulkCreateStudents,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["students"]);
      alert(`${data.length} students created successfully!`);
      resetForm();
    },
    onError: (error) => {
      console.error("Error bulk creating students:", error);
      const errorMessage =
        error.response?.data || error.message || "Unknown error";
      alert("Error bulk creating students: " + errorMessage);
    },
  });

  const updateTeacherMutation = useMutation({
    mutationFn: ({ id, data }) => updateTeacher({ id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries(["teachers"]);
      alert("Teacher updated successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error updating teacher: " + error.message);
    },
  });

  const deleteTeacherMutation = useMutation({
    mutationFn: deleteTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries(["teachers"]);
      alert("Teacher deleted successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error deleting teacher: " + error.message);
    },
  });

  const bulkCreateTeachersMutation = useMutation({
    mutationFn: bulkCreateTeachers,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["teachers"]);
      alert(`${data.length} teachers created successfully!`);
      resetForm();
    },
    onError: (error) => {
      console.error("Error bulk creating teachers:", error);
      const errorMessage =
        error.response?.data || error.message || "Unknown error";
      alert("Error bulk creating teachers: " + errorMessage);
    },
  });

  const createCourseMutation = useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      console.log("✅ Course created successfully!");
      queryClient.invalidateQueries(["courses"]);
      alert("✅ SUCCESS: Course created successfully!");
      resetForm();
    },
    onError: (error) => {
      console.error("❌ Error creating course:", error);
      alert(
        "❌ ERROR creating course: " + (error.response?.data || error.message)
      );
    },
  });

  const updateCourseMutation = useMutation({
    mutationFn: ({ courseCode, data }) => updateCourse({ courseCode, data }),
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
      alert("Course updated successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error updating course: " + error.message);
    },
  });

  const deleteCourseMutation = useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
      alert("Course deleted successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error deleting course: " + error.message);
    },
  });

  const bulkCreateCoursesMutation = useMutation({
    mutationFn: bulkCreateCourses,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["courses"]);
      alert(`${data.length} courses created successfully!`);
      resetForm();
    },
    onError: (error) => {
      console.error("Error bulk creating courses:", error);
      const errorMessage =
        error.response?.data || error.message || "Unknown error";
      alert("Error bulk creating courses: " + errorMessage);
    },
  });

  const createSyllabusMutation = useMutation({
    mutationFn: createSyllabus,
    onSuccess: () => {
      console.log("✅ Syllabus created successfully!");
      queryClient.invalidateQueries(["syllabus"]);
      alert("✅ SUCCESS: Syllabus created successfully!");
      resetForm();
    },
    onError: (error) => {
      console.error("❌ Error creating syllabus:", error);
      alert(
        "❌ ERROR creating syllabus: " + (error.response?.data || error.message)
      );
    },
  });

  const updateSyllabusMutation = useMutation({
    mutationFn: ({ id, data }) => updateSyllabus({ id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries(["syllabus"]);
      alert("Syllabus updated successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error updating syllabus: " + error.message);
    },
  });

  const deleteSyllabusMutation = useMutation({
    mutationFn: deleteSyllabus,
    onSuccess: () => {
      queryClient.invalidateQueries(["syllabus"]);
      alert("Syllabus deleted successfully!");
      resetForm();
    },
    onError: (error) => {
      alert("Error deleting syllabus: " + error.message);
    },
  });

  const bulkCreateSyllabusMutation = useMutation({
    mutationFn: bulkCreateSyllabus,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["syllabus"]);
      alert(`${data.length} syllabus entries created successfully!`);
      resetForm();
    },
    onError: (error) => {
      console.error("Error bulk creating syllabus:", error);
      const errorMessage =
        error.response?.data || error.message || "Unknown error";
      alert("Error bulk creating syllabus: " + errorMessage);
    },
  });

  // Create user + profile (student/teacher) via admin endpoint
  const createUserMutation = useMutation({
    mutationFn: adminCreateUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["students"]);
      queryClient.invalidateQueries(["teachers"]);
      alert("✅ User and profile created successfully!");
      resetForm();
    },
    onError: (error) => {
      console.error("❌ Error creating user/profile:", error);
      const errorMessage =
        error.response?.data?.message || error.response?.data || error.message;
      alert("❌ Error creating user/profile: " + errorMessage);
    },
  });

  const assignCourseMutation = useMutation({
    mutationFn: assignCourseToTeacher,
    onSuccess: () => {
      console.log("✅ Course assigned successfully!");
      alert("✅ SUCCESS: Course assigned to teacher successfully!");
      setSelectedTeacher(null);
      setSelectedCourse(null);
      setTeacherSearchQuery("");
      setCourseSearchQuery("");
    },
    onError: (error) => {
      console.error("❌ Error assigning course:", error);
      const errorMessage =
        error.response?.data?.message || error.message || "Unknown error";
      alert("❌ ERROR assigning course: " + errorMessage);
    },
  });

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

    const uniqueId = UniqueId([], 8);
    const assignmentData = {
      uniqueId,
      teacherId: selectedTeacher.teachersId,
      courseId: selectedCourse.courseCode,
    };

    console.log("Assigning course:", assignmentData);
    assignCourseMutation.mutate(assignmentData);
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
            studentsId: parts[0] || UniqueId([], 8),
            studentName: parts[1] || "",
            studentMail: parts[2] || "",
            department: parts[3] || "",
            phone: "",
            year: "",
            address: "",
            cgpa: 0.0,
            creditsCompleted: 0,
            totalCredits: 0,
            currentSemester: 1,
            picturePath: "",
          };
        } else if (activeTab === "teachers") {
          return {
            teachersId: parts[0] || UniqueId([], 8),
            teachersName: parts[1] || "",
            email: parts[2] || "",
            department: parts[3] || "",
            phone: "",
            address: "",
            profilePath: "",
          };
        } else if (activeTab === "courses") {
          return {
            courseCode: parts[0] || "",
            courseTitle: parts[1] || "",
            credit: parseFloat(parts[2]) || 3.0,
          };
        } else if (activeTab === "syllabus") {
          return {
            courseCode: parts[0] || "",
            content: parts[1] || "",
          };
        }
        return null;
      });
      return data.filter((d) => d !== null);
    } catch (error) {
      console.error("Error parsing bulk data:", error);
      alert("Error parsing bulk data. Please check the format.");
      return [];
    }
  };

  const handleBulkInsert = () => {
    if (!bulkData.trim()) {
      alert("Please enter data to insert");
      return;
    }

    const data = parseBulkData();

    if (data.length === 0) {
      alert("No valid data to insert. Please check the format.");
      return;
    }

    console.log("Bulk insert data:", data);

    if (activeTab === "students") {
      console.log("Calling bulkCreateStudentsMutation");
      bulkCreateStudentsMutation.mutate(data);
    } else if (activeTab === "teachers") {
      console.log("Calling bulkCreateTeachersMutation");
      bulkCreateTeachersMutation.mutate(data);
    } else if (activeTab === "courses") {
      console.log("Calling bulkCreateCoursesMutation");
      bulkCreateCoursesMutation.mutate(data);
    } else if (activeTab === "syllabus") {
      console.log("Calling bulkCreateSyllabusMutation");
      bulkCreateSyllabusMutation.mutate(data);
    }
  };

  const handleFormSubmit = () => {
    if (activeTab === "students") {
      if (modalType === "add") {
        // Validate required fields
        if (!formData.studentName || formData.studentName.trim() === "") {
          alert("Student name is required");
          return;
        }
        if (!formData.studentsId || formData.studentsId.trim() === "") {
          alert("Student ID is required");
          return;
        }

        // Build admin create-user request for student role
        const adminRequest = {
          email: formData.studentMail,
          password: formData.password ?? "12345678",
          role: 0,
          studentsId: formData.studentsId,
          studentName: formData.studentName || "",
          studentMail: formData.studentMail || "",
          phone: formData.phone || "",
          department: formData.department || "",
          year: formData.year || "",
          address: formData.address || "",
          picturePath: formData.picturePath || "",
          cgpa: formData.cgpa || 0.0,
          creditsCompleted: formData.creditsCompleted || 0,
          totalCredits: formData.totalCredits || 0,
          currentSemester: formData.currentSemester || 1,
        };
        console.log(
          "Creating user+student profile via admin endpoint:",
          adminRequest
        );
        createUserMutation.mutate(adminRequest);
      } else if (modalType === "edit") {
        console.log("Updating student:", selectedItem.studentsId, formData);
        updateStudentMutation.mutate({
          id: selectedItem.studentsId,
          data: formData,
        });
      } else if (modalType === "delete") {
        console.log("Deleting student:", selectedItem.studentsId);
        deleteStudentMutation.mutate(selectedItem.studentsId);
      }
    } else if (activeTab === "teachers") {
      if (modalType === "add") {
        // Validate required fields
        if (!formData.teachersName || formData.teachersName.trim() === "") {
          alert("Teacher name is required");
          return;
        }
        if (!formData.teachersId || formData.teachersId.trim() === "") {
          alert("Teacher ID is required");
          return;
        }

        // Build admin create-user request for teacher role
        const adminTeacherRequest = {
          email: formData.email,
          password: formData.password ?? "12345678",
          role: 1,
          teachersId: formData.teachersId,
          teachersName: formData.teachersName || "",
          teacherEmail: formData.email || "",
          teacherPhone: formData.phone || "",
          teacherDepartment: formData.department || "",
          teacherAddress: formData.address || "",
          profilePath: formData.profilePath || "",
        };
        console.log(
          "Creating user+teacher profile via admin endpoint:",
          adminTeacherRequest
        );
        createUserMutation.mutate(adminTeacherRequest);
      } else if (modalType === "edit") {
        console.log("Updating teacher:", selectedItem.teachersId, formData);
        updateTeacherMutation.mutate({
          id: selectedItem.teachersId,
          data: formData,
        });
      } else if (modalType === "delete") {
        console.log("Deleting teacher:", selectedItem.teachersId);
        deleteTeacherMutation.mutate(selectedItem.teachersId);
      }
    } else if (activeTab === "courses") {
      if (modalType === "add") {
        // Validate required fields
        if (!formData.courseCode || formData.courseCode.trim() === "") {
          alert("Course code is required");
          return;
        }
        if (!formData.courseTitle || formData.courseTitle.trim() === "") {
          alert("Course title is required");
          return;
        }

        const newCourse = {
          courseCode: formData.courseCode,
          courseTitle: formData.courseTitle,
          credit: formData.credit || 3.0,
        };
        console.log("Creating course:", newCourse);
        createCourseMutation.mutate(newCourse);
      } else if (modalType === "edit") {
        // Use the DB id for update/delete requests (controller expects numeric id)
        console.log(
          "Updating course:",
          selectedItem.id || selectedItem.courseCode,
          formData
        );
        updateCourseMutation.mutate({
          courseCode: selectedItem.id || selectedItem.courseCode,
          data: formData,
        });
      } else if (modalType === "delete") {
        console.log(
          "Deleting course:",
          selectedItem.id || selectedItem.courseCode
        );
        deleteCourseMutation.mutate(selectedItem.id || selectedItem.courseCode);
      }
    } else if (activeTab === "syllabus") {
      if (modalType === "add") {
        // Validate required fields
        if (!formData.courseCode || formData.courseCode.trim() === "") {
          alert("Course code is required");
          return;
        }
        if (!formData.content || formData.content.trim() === "") {
          alert("Syllabus content is required");
          return;
        }

        console.log("Creating syllabus:", formData);
        createSyllabusMutation.mutate(formData);
      } else if (modalType === "edit") {
        console.log("Updating syllabus:", selectedItem.id, formData);
        updateSyllabusMutation.mutate({
          id: selectedItem.id,
          data: formData,
        });
      } else if (modalType === "delete") {
        console.log("Deleting syllabus:", selectedItem.id);
        deleteSyllabusMutation.mutate(selectedItem.id);
      }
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
      id: "syllabus",
      label: "Syllabus",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "assign",
      label: "Assign Course",
      icon: <UserCheck className="w-5 h-5" />,
    },
  ];

  const isLoading =
    loadingStudents || loadingTeachers || loadingCourses || loadingSyllabus;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Admin Panel
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Manage students, teachers, courses, syllabus, and assignments
          </p>
          {isLoading && (
            <div className="mt-3 text-sm text-gray-500">Loading data...</div>
          )}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg mb-4 sm:mb-6">
          <div className="flex flex-wrap gap-2 p-3 sm:p-4 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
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
          <div className="p-3 sm:p-6">
            {/* Action Buttons */}
            {activeTab !== "assign" && (
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6">
                <button
                  onClick={() => openModal("add")}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-md transition-all text-sm sm:text-base"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Add New</span>
                </button>
                <button
                  onClick={() => openModal("bulk")}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium shadow-md transition-all text-sm sm:text-base"
                >
                  <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Bulk Insert</span>
                </button>
              </div>
            )}

            {/* Students Tab */}
            {activeTab === "students" && (
              <div className="overflow-x-auto -mx-3 sm:mx-0">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Student ID
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Name
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Email
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Department
                          </th>
                          <th className="px-3 py-3 text-center text-xs sm:text-sm font-semibold text-gray-700">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {students.map((student) => (
                          <tr
                            key={student.studentsId}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800 font-medium">
                              {student.studentsId}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800">
                              {student.studentName}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {student.studentMail}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {student.department}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => openModal("edit", student)}
                                  className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                  onClick={() => openModal("delete", student)}
                                  className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Teachers Tab */}
            {activeTab === "teachers" && (
              <div className="overflow-x-auto -mx-3 sm:mx-0">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Teacher ID
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Name
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Email
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Department
                          </th>
                          <th className="px-3 py-3 text-center text-xs sm:text-sm font-semibold text-gray-700">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {teachers.map((teacher) => (
                          <tr
                            key={teacher.teachersId}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800 font-medium">
                              {teacher.teachersId}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800">
                              {teacher.teachersName}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {teacher.email}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {teacher.department}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => openModal("edit", teacher)}
                                  className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                  onClick={() => openModal("delete", teacher)}
                                  className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Courses Tab */}
            {activeTab === "courses" && (
              <div className="overflow-x-auto -mx-3 sm:mx-0">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Course Code
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Course Title
                          </th>
                          <th className="hidden sm:table-cell px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Credit
                          </th>
                          <th className="px-3 py-3 text-center text-xs sm:text-sm font-semibold text-gray-700">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {courses.map((course) => (
                          <tr
                            key={course.courseCode}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800 font-medium">
                              {course.courseCode}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800">
                              {course.courseTitle}
                            </td>
                            <td className="hidden sm:table-cell px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {course.credit}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => openModal("edit", course)}
                                  className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                  onClick={() => openModal("delete", course)}
                                  className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Syllabus Tab */}
            {activeTab === "syllabus" && (
              <div className="overflow-x-auto -mx-3 sm:mx-0">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            ID
                          </th>
                          <th className="px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Course Code
                          </th>
                          <th className="hidden md:table-cell px-3 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                            Content Preview
                          </th>
                          <th className="px-3 py-3 text-center text-xs sm:text-sm font-semibold text-gray-700">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {syllabusList.map((syllabus) => (
                          <tr key={syllabus.id} className="hover:bg-gray-50">
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800 font-medium">
                              {syllabus.id}
                            </td>
                            <td className="px-3 py-3 text-xs sm:text-sm text-gray-800">
                              {syllabus.courseCode}
                            </td>
                            <td className="hidden md:table-cell px-3 py-3 text-xs sm:text-sm text-gray-600">
                              {syllabus.content?.substring(0, 50)}...
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => openModal("edit", syllabus)}
                                  className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                  onClick={() => openModal("delete", syllabus)}
                                  className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Assign Course Tab */}
            {activeTab === "assign" && (
              <div className="max-w-2xl mx-auto">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-blue-200">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
                    Assign Course to Teacher
                  </h3>
                  <div className="space-y-4 sm:space-y-6">
                    {/* Teacher Selection with Search */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Teacher
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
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
                          onBlur={() =>
                            setTimeout(() => setShowTeacherDropdown(false), 200)
                          }
                          placeholder="Search by name, ID or department..."
                          className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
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
                                  <div className="font-medium text-gray-800 text-sm sm:text-base">
                                    {teacher.teachersName}
                                  </div>
                                  <div className="text-xs sm:text-sm text-gray-600">
                                    ID: {teacher.teachersId} • Department:{" "}
                                    {teacher.department}
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-xs sm:text-sm text-gray-500">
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
                              <div className="font-medium text-gray-800 text-sm sm:text-base">
                                {selectedTeacher.teachersName}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-600">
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
                          <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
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
                          onBlur={() =>
                            setTimeout(() => setShowCourseDropdown(false), 200)
                          }
                          placeholder="Search by course code or title..."
                          className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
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
                                  <div className="font-medium text-gray-800 text-sm sm:text-base">
                                    {course.courseCode} - {course.courseTitle}
                                  </div>
                                  <div className="text-xs sm:text-sm text-gray-600">
                                    Credit: {course.credit}
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-xs sm:text-sm text-gray-500">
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
                              <div className="font-medium text-gray-800 text-sm sm:text-base">
                                {selectedCourse.courseCode} -{" "}
                                {selectedCourse.courseTitle}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-600">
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
                      className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all disabled:bg-gray-400 disabled:cursor-not-allowed text-sm sm:text-base"
                    >
                      <UserCheck className="w-4 h-4 sm:w-5 sm:h-5" />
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
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800">
                {modalType === "add" && `Add New ${activeTab.slice(0, -1)}`}
                {modalType === "edit" && `Edit ${activeTab.slice(0, -1)}`}
                {modalType === "delete" && `Delete ${activeTab.slice(0, -1)}`}
                {modalType === "bulk" && `Bulk Insert ${activeTab}`}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6">
              {modalType === "bulk" ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Paste CSV Data (one record per line)
                  </label>
                  {activeTab === "students" && (
                    <p className="text-xs sm:text-sm text-gray-500 mb-2">
                      Format: ID, Name, Email, Department
                    </p>
                  )}
                  {activeTab === "teachers" && (
                    <p className="text-xs sm:text-sm text-gray-500 mb-2">
                      Format: ID, Name, Email, Department
                    </p>
                  )}
                  {activeTab === "courses" && (
                    <p className="text-xs sm:text-sm text-gray-500 mb-2">
                      Format: Course Code, Course Title, Credit
                    </p>
                  )}
                  {activeTab === "syllabus" && (
                    <p className="text-xs sm:text-sm text-gray-500 mb-2">
                      Format: Course Code, Content
                    </p>
                  )}
                  <textarea
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                    className="w-full h-64 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-xs sm:text-sm"
                    placeholder="Paste your CSV data here..."
                  />
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleBulkInsert}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all text-sm sm:text-base"
                    >
                      <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
                      Insert Data
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-all text-sm sm:text-base"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : modalType === "delete" ? (
                <div>
                  <p className="text-sm sm:text-base text-gray-700 mb-6">
                    Are you sure you want to delete this{" "}
                    {activeTab.slice(0, -1)}? This action cannot be undone.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleFormSubmit}
                      className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all text-sm sm:text-base"
                    >
                      Delete
                    </button>
                    <button
                      onClick={resetForm}
                      className="flex-1 px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-all text-sm sm:text-base"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Student Form */}
                  {activeTab === "students" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Student ID <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="studentsId"
                            value={formData.studentsId || ""}
                            onChange={handleInputChange}
                            disabled={modalType === "edit"}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 text-sm sm:text-base"
                            placeholder={
                              modalType === "edit" ? "" : "Enter Student ID"
                            }
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="studentName"
                            value={formData.studentName || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="studentMail"
                            value={formData.studentMail || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="password"
                            value={formData.password ?? "12345678"}
                            readOnly
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                            placeholder="Set an initial password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Department <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="department"
                            value={formData.department || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Teacher Form */}
                  {activeTab === "teachers" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Teacher ID <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="teachersId"
                            value={formData.teachersId || ""}
                            onChange={handleInputChange}
                            disabled={modalType === "edit"}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 text-sm sm:text-base"
                            placeholder={
                              modalType === "edit" ? "" : "Enter Teacher ID"
                            }
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="teachersName"
                            value={formData.teachersName || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="password"
                            value={formData.password ?? "12345678"}
                            readOnly
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                            placeholder="Set an initial password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Department <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="department"
                            value={formData.department || ""}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Course Form */}
                  {activeTab === "courses" && (
                    <>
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
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 text-sm sm:text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Title
                        </label>
                        <input
                          type="text"
                          name="courseTitle"
                          value={formData.courseTitle || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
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
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      </div>
                    </>
                  )}

                  {/* Syllabus Form */}
                  {activeTab === "syllabus" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Code
                        </label>
                        <input
                          type="text"
                          name="courseCode"
                          value={formData.courseCode || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Syllabus Content
                        </label>
                        <textarea
                          name="content"
                          value={formData.content || ""}
                          onChange={handleInputChange}
                          rows={10}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                          placeholder="Enter the syllabus content..."
                        />
                      </div>
                    </>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleFormSubmit}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all text-sm sm:text-base"
                    >
                      <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                      {modalType === "add" ? "Create" : "Update"}
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-all text-sm sm:text-base"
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
