import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8082/api",
});

export const getAssignments = async (id) => {
  const res = await api.get(`/assignments/teacher/${id}`);
  return res.data;
};
export const getAllAssignments = async () => {
  const res = await api.get(`/assignments`);
  return res.data;
};

export const getAssignmentsByCorseCode = async (courseCode) => {
  const res = await api.get(`/assignments/course/${courseCode}`);
  return res.data;
};

export const getAnnouncements = async (id) => {
  const res = await api.get(`/announcements/teacher/${id}`);
  return res.data;
};
export const getAllAnnouncements = async () => {
  const res = await api.get(`/announcements`);
  return res.data;
};

export const postData = async (formData) => {
  const res = await api.post("/assignments", formData);
  return res.data;
};

export const postAnnouncements = async (formData) => {
  const res = await api.post("/announcements", formData);
  return res.data;
};

export const updateData = async ({ id, data }) => {
  const res = await api.patch(`/assignments/${id}`, data);
  return res.data;
};

export const patchData = async ({ id, data }) => {
  const res = api.patch(`/announcements/${id}`, data);
  return res.data;
};

export const deleteAssignment = async (id) => {
  const res = await api.delete(`/assignments/${id}`);
  return res.data;
};

export const deleteAnnouncement = async (id) => {
  const res = await api.delete(`/announcements/${id}`);
  return res.data;
};

export const teacherEnrollCourses = async (data) => {
  const res = await api.post("/teacher-enroll", data);
  return res.data;
};

export const teacherEnrolledCourses = async (id) => {
  const res = await api.get(`/teacher-enroll/teacher/${id}`);
  return res.data;
};

export const studentEnrolledCourses = async (id) => {
  const res = await api.get(`/student-enroll/student/${id}`);
  return res.data;
};

export const getStudentEnrollCoursesByCourseCode = async (courseCode) => {
  const res = await api.get(`/student-enroll/course/${courseCode}`);
  return res.data;
};

export const studentEnrollCourses = async (data) => {
  const res = await api.post("/student-enroll", data);
  return res.data;
};

export const getStudentProfileInfo = async () => {
  const res = await api.get("/admins/students");
  return res.data;
};

export const getTeacherProfileInfo = async () => {
  const res = await api.get("/admins/teachers");
  return res.data;
};

export const getTeacherInfoById = async (id) => {
  const res = await api.get(`/teachers/${id}`);
  return res.data;
};

export const updateTeacherInfo = async ({ id, formData }) => {
  const res = await api.patch(`/teachers/${id}`, formData);
  return res.data;
};

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data;
};

export const getCourseContent = async (courseCode) => {
  const res = await api.get(`/syllabus/${courseCode}`);
  return res.data;
};

export const getGrades = async (courseCode) => {
  const res = await api.get(`/grades/course/${courseCode}`);
  return res.data;
};

export const getGradesById = async (id) => {
  const res = await api.get(`/grades/student/${id}`);
  return res.data;
};

export const getStudentInfo = async () => {
  const res = await api.get(`/students`);
  return res.data;
};

export const updateStudentInfo = async ({ id, formData }) => {
  const res = await api.patch(`/students/${id}`, formData);
  return res.data;
};

export const getStudentInfoById = async (id) => {
  const res = await api.get(`/students/${id}`);
  return res.data;
};

export const getEvent = async (createrId) => {
  const res = await api.get(`/calenders/creator/${createrId}`);
  return res.data;
};
export const submitEvent = async ({ createrId, eventData }) => {
  const res = await api.put(`/calenders/creator/${createrId}`, eventData);
  return res.data;
};

export const updateGrade = async ({ courseCode, updates }) => {
  // Send a single object body matching BatchGradeUpdateRequest { courseCode, updates }
  // The backend accepts either an array (with courseCode as query param) or an object.
  // Using the object form is more explicit and avoids query-param parsing issues.
  const res = await api.patch("/grades/update", { courseCode, updates });
  return res.data;
};

export const uploadFile = async (fileData) => {
  const res = await api.post(`/documents/upload`, fileData);
  return res.data;
};

export const uploadMultipleFiles = async (formData) => {
  const res = await api.post(`/documents/upload/multiple`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const getFile = async (documentId) => {
  const res = await api.get(`/documents/unique/${documentId}`);
  return res.data;
};

export const getFileByCourseCode = async (courseCode) => {
  const res = await api.get(`/documents/addedByTeacher/${courseCode}`);
  return res.data;
};

export const getEbook = async () => {
  const res = await api.get(`/documents/book`);
  return res.data;
};

export const getNotes = async () => {
  const res = await api.get(`/documents/note`);
  return res.data;
};

export const getQuestion = async () => {
  const res = await api.get(`/documents/question`);
  return res.data;
};

export const getFileById = async (courseCode) => {
  const res = await api.get(`/documents/addedByTeacher/${courseCode}`);
  return res.data;
};

// Assignment Submission APIs
export const submitAssignment = async (formData) => {
  const res = await api.post("/submissions/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const getAssignmentSubmissions = async (assignmentId) => {
  const res = await api.get(`/submissions/assignment/${assignmentId}`);
  return res.data;
};

export const getStudentSubmissions = async (studentId) => {
  const res = await api.get(`/submissions/student/${studentId}`);
  return res.data;
};

export const checkSubmissionStatus = async (assignmentId, studentId) => {
  const res = await api.get(`/submissions/check/${assignmentId}/${studentId}`);
  return res.data;
};

export const deleteSubmission = async (id) => {
  const res = await api.delete(`/submissions/${id}`);
  return res.data;
};

// Admin APIs
export const createStudent = async (data) => {
  const res = await api.post("/admins/students", data);
  return res.data;
};

export const updateStudent = async ({ id, data }) => {
  const res = await api.put(`/admins/students/${id}`, data);
  return res.data;
};

export const deleteStudent = async (id) => {
  const res = await api.delete(`/admins/students/${id}`);
  return res.data;
};

export const createTeacher = async (data) => {
  const res = await api.post("/admins/teachers", data);
  return res.data;
};

export const updateTeacher = async ({ id, data }) => {
  const res = await api.put(`/admins/teachers/${id}`, data);
  return res.data;
};

export const deleteTeacher = async (id) => {
  const res = await api.delete(`/admins/teachers/${id}`);
  return res.data;
};

export const createCourse = async (data) => {
  const res = await api.post("/admins/courses", data);
  return res.data;
};

export const updateCourse = async ({ courseCode, data }) => {
  const res = await api.put(`/admins/courses/${courseCode}`, data);
  return res.data;
};

export const deleteCourse = async (courseCode) => {
  const res = await api.delete(`/admins/courses/${courseCode}`);
  return res.data;
};

export const bulkCreateStudents = async (students) => {
  const res = await api.post("/admins/students/bulk", students);
  return res.data;
};

export const bulkCreateTeachers = async (teachers) => {
  const res = await api.post("/admins/teachers/bulk", teachers);
  return res.data;
};

export const bulkCreateCourses = async (courses) => {
  const res = await api.post("/admins/courses/bulk", courses);
  return res.data;
};

export const assignCourseToTeacher = async (data) => {
  const res = await api.post("/admins/assign-course", data);
  return res.data;
};

// Syllabus APIs
export const getSyllabus = async () => {
  const res = await api.get("/admins/syllabus");
  return res.data;
};

export const createSyllabus = async (data) => {
  const res = await api.post("/admins/syllabus", data);
  return res.data;
};

export const updateSyllabus = async ({ id, data }) => {
  const res = await api.put(`/admins/syllabus/${id}`, data);
  return res.data;
};

export const deleteSyllabus = async (id) => {
  const res = await api.delete(`/admins/syllabus/${id}`);
  return res.data;
};

export const bulkCreateSyllabus = async (syllabusList) => {
  const res = await api.post("/admins/syllabus/bulk", syllabusList);
  return res.data;
};

// Profile Picture Upload API
export const uploadProfilePicture = async (file, uploaderId) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("uploaderId", uploaderId);
  formData.append("isProfile", "true");

  const res = await api.post("/documents/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const login = async (data) => {
  const res = await api.post(`/auth/login`, data);
  return res.data;
};

export const checkEmail = async (email) => {
  const res = await api.get(`/auth/check`, {
    params: { email },
  });
  return res.data;
};

export const forgotPassword = async (data) => {
  const res = await api.put(`/auth/forgot`, data);
  return res.data;
};

export const signup = async (data) => {
  const res = await api.post(`/auth/signup`, data);
  return res.data;
};

// Admin: create user + profile in one call
export const adminCreateUser = async (data) => {
  const res = await api.post(`/admins/users`, data);
  return res.data;
};

export default api;
