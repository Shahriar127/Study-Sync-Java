import {
  AcademicCapIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingLibraryIcon,
  CameraIcon,
  CheckIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  UserCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useSelector } from "react-redux";
import {
  getCourses,
  getTeacherInfoById,
  teacherEnrolledCourses,
  updateTeacherInfo,
  uploadProfilePicture,
} from "../Server/Axios/api";
import Error from "./Error";
import Loading from "./Loading";

const TeacherProfile = ({ userId, userInfo }) => {
  const user = useSelector((state) => state.logIn.user);
  // Use nullish coalescing and grouping to avoid userInfo overriding the id
  const id = userId ?? (user?.role === 0 ? user?.studentsId : user?.teachersId);
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedImageFile, setSelectedImageFile] = useState(null);

  // Always use 'id' for queries, regardless of userInfo override
  const {
    data: enrollCourses,
    isPending: p,
    isError: e,
  } = useQuery({
    queryKey: ["teacher-enroll", id],
    queryFn: () => teacherEnrolledCourses(id),
    enabled: !!id,
  });

  const {
    data: coursesInfo,
    isPending: cp,
    isError: ce,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const {
    data: teacherInfo1,
    isPending: P,
    isError: E,
  } = useQuery({
    queryKey: ["teacher-info", id],
    queryFn: () => getTeacherInfoById(id),
    enabled: !!id,
  });

  // teacherInfo can be overridden by userInfo, but queries always use correct id
  const teacherInfo = userInfo || teacherInfo1;

  const updateMutation = useMutation({
    mutationFn: updateTeacherInfo,
    onSuccess: (updatedData) => {
      queryClient.setQueryData(["teacher-info", id], updatedData);
      setIsEditing(false);
      setImagePreview(null);
      setSelectedImageFile(null);
      alert("Profile updated successfully!");
    },
    onError: (error) => {
      console.error("Update failed:", error);
      alert(
        "Failed to update profile: " + (error.response?.data || error.message)
      );
    },
  });

  const handleEdit = () => {
    setFormData({ ...(teacherInfo ?? {}) });
    setImagePreview(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(null);
    setImagePreview(null);
    setSelectedImageFile(null);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setSelectedImageFile(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.teachersName.trim()) {
      alert("Name is required");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      alert("Valid email is required");
      return;
    }
    if (!formData.phone.trim()) {
      alert("Phone number is required");
      return;
    }

    try {
      let profilePath = formData.profilePath;

      // If a new image was selected, upload it to S3 first
      if (selectedImageFile) {
        setUploadingImage(true);
        try {
          const uploadResponse = await uploadProfilePicture(
            selectedImageFile,
            id
          );
          profilePath = uploadResponse.url; // Get S3 URL from response
          console.log("Image uploaded to S3:", profilePath);
        } catch (error) {
          console.error("Image upload failed:", error);
          alert(
            "Failed to upload image: " + (error.response?.data || error.message)
          );
          setUploadingImage(false);
          return;
        }
        setUploadingImage(false);
      }

      // Update profile with S3 URL
      updateMutation.mutate({
        id,
        formData: {
          ...formData,
          profilePath,
        },
      });
    } catch (error) {
      console.error("Profile update failed:", error);
      alert("Failed to update profile");
    }
  };

//   if (p || P || cp) return <Loading />;
//   if (e || E || ce) return <Error />;

  // Check if data exists before rendering
  if (!teacherInfo || !enrollCourses || !coursesInfo) return <Loading />;

  const currentData = isEditing ? formData : teacherInfo;

  // Merge enrolled courses with course details
  const enrolledCoursesDetails =
    enrollCourses?.map((enrollment) => {
      const courseDetail = coursesInfo?.find(
        (course) => course.courseCode === enrollment?.courseId
      );
      return {
        ...enrollment,
        courseTitle: courseDetail?.courseTitle ?? "Unknown Course",
        credit: courseDetail?.credit ?? 0,
      };
    }) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50">
      {/* Enhanced Header with Pattern Background */}
      <div className="relative bg-gradient-to-r from-purple-600 via-indigo-700 to-blue-700 overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
          <div className="flex flex-col items-center gap-6">
            {/* Profile Picture Section */}
            <div className="relative group">
              <div className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full border-4 sm:border-6 border-white shadow-2xl overflow-hidden bg-white ring-4 ring-purple-400/30 transition-all duration-300 group-hover:ring-purple-400/50">
                {(isEditing && imagePreview) || currentData?.profilePath ? (
                  <img
                    src={
                      (isEditing && imagePreview)
                        ? imagePreview
                        : currentData?.profilePath
                    }
                    alt={currentData?.teachersName ?? ""}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-200">
                    <UserCircleIcon className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 text-purple-400" />
                  </div>
                )}
              </div>
              {isEditing ? (
                <label
                  htmlFor="profile-upload"
                  className="absolute bottom-2 right-2 w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-full shadow-xl flex items-center justify-center hover:bg-purple-700 transition-all duration-300 hover:scale-110 cursor-pointer group"
                >
                  <CameraIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              ) : (
                <button
                  onClick={handleEdit}
                  className="absolute bottom-2 right-2 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-purple-50 transition-all duration-300 hover:scale-110 group"
                >
                  <PencilSquareIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 group-hover:text-purple-700" />
                </button>
              )}
            </div>

            {/* Teacher Info */}
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 text-white drop-shadow-lg">
                {currentData?.teachersName ?? ""}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:gap-4 text-xs sm:text-sm lg:text-base">
                <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                  <AcademicCapIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="font-mono font-semibold text-white">
                    {currentData?.teachersId ?? ""}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                  <BuildingLibraryIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="text-white">{currentData?.department ?? ""}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                  <BriefcaseIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="text-white">Faculty Member</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
              {/* Left Column - Enrolled Courses */}
              <div className="lg:col-span-4 xl:col-span-4 space-y-4 sm:space-y-6">
                {/* Enrolled Courses Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-6 transform transition-all duration-300 hover:shadow-2xl">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <BookOpenIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-800">
                        Enrolled Courses
                      </h3>
                      <p className="text-xs text-gray-500">
                        {enrolledCoursesDetails.length} courses
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {enrolledCoursesDetails.length > 0 ? (
                      enrolledCoursesDetails.map((course, index) => (
                        <div
                          key={index}
                          className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono font-semibold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                              {course?.courseId ?? ""}
                            </span>
                            <span className="text-xs text-gray-500">
                              {course?.credit ?? 0} credits
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-800 line-clamp-2">
                            {course?.courseTitle ?? ""}
                          </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <BookOpenIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                        <p className="text-sm">No courses enrolled yet</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Information Cards */}
              <div className="lg:col-span-8 xl:col-span-8 space-y-4 sm:space-y-6">
                {/* Contact Information Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-6 lg:p-8 transform transition-all duration-300 hover:shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <EnvelopeIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                      Contact Information
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Email */}
                    <div className="group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Email Address
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={formData?.email ?? ""}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          className="w-full px-4 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-sm sm:text-base group-hover:border-purple-300"
                          placeholder="teacher@mbstu.ac.bd"
                        />
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 group-hover:border-blue-300 transition-all">
                          <EnvelopeIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-800 break-all font-medium">
                            {currentData?.email ?? ""}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={formData?.phone ?? ""}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          className="w-full px-4 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-sm sm:text-base group-hover:border-purple-300"
                          placeholder="01710000001"
                        />
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 group-hover:border-green-300 transition-all">
                          <PhoneIcon className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-800 font-medium">
                            {currentData?.phone ?? ""}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Address */}
                    <div className="sm:col-span-2 group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Address
                      </label>
                      {isEditing ? (
                        <textarea
                          value={formData?.address ?? ""}
                          onChange={(e) =>
                            handleChange("address", e.target.value)
                          }
                          rows="3"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all resize-none text-sm sm:text-base group-hover:border-purple-300"
                          placeholder="Enter your address"
                        />
                      ) : (
                        <div className="flex items-start gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100 group-hover:border-purple-300 transition-all">
                          <MapPinIcon className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm sm:text-base text-gray-800 font-medium">
                            {currentData?.address ?? ""}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Academic Details Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-6 lg:p-8 transform transition-all duration-300 hover:shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <AcademicCapIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                      Academic Details
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Teacher ID - Non-editable */}
                    <div className="group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Teacher ID
                      </label>
                      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl border-2 border-gray-300">
                        <span className="text-sm sm:text-base text-gray-800 font-mono font-bold">
                          {currentData?.teachersId ?? ""}
                        </span>
                        <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-full font-medium">
                          Non-editable
                        </span>
                      </div>
                    </div>

                    {/* Department */}
                    <div className="group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Department
                      </label>
                      {isEditing ? (
                        <select
                          value={formData?.department ?? ""}
                          onChange={(e) =>
                            handleChange("department", e.target.value)
                          }
                          className="w-full px-4 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-sm sm:text-base bg-white group-hover:border-purple-300"
                        >
                          <option value="CSE">
                            Computer Science & Engineering
                          </option>
                          <option value="EEE">
                            Electrical & Electronic Engineering
                          </option>
                          <option value="CE">Civil Engineering</option>
                          <option value="ME">Mechanical Engineering</option>
                          <option value="IPE">
                            Industrial & Production Engineering
                          </option>
                          <option value="Mathematics">Mathematics</option>
                          <option value="Physics">Physics</option>
                          <option value="Chemistry">Chemistry</option>
                        </select>
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100 group-hover:border-orange-300 transition-all">
                          <BuildingLibraryIcon className="w-5 h-5 text-orange-600 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-800 font-medium">
                            {currentData?.department ?? ""}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Teacher Name */}
                    <div className="sm:col-span-2 group">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData?.teachersName ?? ""}
                          onChange={(e) =>
                            handleChange("teachersName", e.target.value)
                          }
                          className="w-full px-4 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-sm sm:text-base group-hover:border-purple-300"
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3 sm:py-3.5 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border border-rose-100 group-hover:border-rose-300 transition-all">
                          <UserCircleIcon className="w-5 h-5 text-rose-600 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-800 font-medium">
                            {currentData?.teachersName ?? ""}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Action Buttons */}
            {isEditing && (
              <div className="fixed bottom-6 right-6 z-50 flex gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={updateMutation.isPending}
                  className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-full shadow-2xl hover:bg-gray-50 hover:scale-105 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="hidden sm:inline">Cancel</span>
                </button>
                <button
                  type="submit"
                  disabled={updateMutation.isPending || uploadingImage}
                  className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-2xl hover:from-purple-700 hover:to-indigo-700 hover:scale-105 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  {updateMutation.isPending || uploadingImage ? (
                    <>
                      <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span className="hidden sm:inline">
                        {uploadingImage ? "Uploading..." : "Saving..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="hidden sm:inline">Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
