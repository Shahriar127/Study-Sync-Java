import {
  Award,
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileCard = ({ info }) => {
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();
  const isStudent = !!info.studentsId;

  const name = isStudent ? info.studentName : info.teachersName;
  const id = isStudent ? info.studentsId : info.teachersId;
  const email = isStudent ? info.studentMail : info.email;
  const profilePath = isStudent ? info.picturePath : info.profilePath;

  const handleViewProfile = () => {
    navigate("/app/profile", {
      state: {
        userInfo: info,
        isTeacher: !isStudent,
        userId: id,
      },
    });
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 hover:scale-[1.02] h-full flex flex-col">
      {/* Gradient Background Accent */}
      <div
        className={`absolute top-0 left-0 right-0 h-28 ${
          isStudent
            ? "bg-gradient-to-br from-blue-500 to-indigo-600"
            : "bg-gradient-to-br from-purple-500 to-pink-600"
        }`}
      />

      {/* Profile Content */}
      <div className="relative pt-14 pb-5 px-5 flex flex-col flex-1">
        {/* Profile Image/Avatar */}
        <div className="flex justify-center mb-4">
          <div className="relative">
            {profilePath && !imageError ? (
              <img
                src={profilePath}
                alt={name}
                onError={() => setImageError(true)}
                className="w-20 h-20 rounded-full border-4 border-white shadow-xl object-cover"
              />
            ) : (
              <div
                className={`w-20 h-20 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-2xl font-bold text-white ${
                  isStudent
                    ? "bg-gradient-to-br from-blue-400 to-indigo-500"
                    : "bg-gradient-to-br from-purple-400 to-pink-500"
                }`}
              >
                {name?.charAt(0).toUpperCase()}
              </div>
            )}
            {/* Role Badge */}
            <div
              className={`absolute -bottom-1 -right-1 ${
                isStudent ? "bg-blue-500" : "bg-purple-500"
              } rounded-full p-1.5 shadow-lg border-2 border-white`}
            >
              {isStudent ? (
                <GraduationCap className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>
          </div>
        </div>

        {/* Name and ID */}
        <div className="text-center mb-4">
          <h3
            className="text-lg font-bold text-gray-900 mb-1 line-clamp-1"
            title={name}
          >
            {name}
          </h3>
          <p className="text-xs text-gray-500 font-semibold tracking-wide">
            {id}
          </p>
        </div>

        {/* Info List */}
        <div className="space-y-2.5 flex-1">
          <div className="flex items-center gap-2.5 text-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <Mail className="w-4 h-4 text-gray-500" />
            </div>
            <span
              className="text-gray-700 text-xs break-all line-clamp-1"
              title={email}
            >
              {email}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-gray-500" />
            </div>
            <span className="text-gray-700 text-xs font-medium">
              {info.department}
            </span>
          </div>

          {info.phone && (
            <div className="flex items-center gap-2.5 text-sm">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                <Phone className="w-4 h-4 text-gray-500" />
              </div>
              <span className="text-gray-700 text-xs">{info.phone}</span>
            </div>
          )}

          {info.address && (
            <div className="flex items-center gap-2.5 text-sm">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-gray-500" />
              </div>
              <span
                className="text-gray-700 text-xs line-clamp-2"
                title={info.address}
              >
                {info.address}
              </span>
            </div>
          )}
        </div>

        {/* Student-specific info */}
        {isStudent && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Award className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <p className="text-[10px] text-gray-600 font-medium uppercase tracking-wide mb-0.5">
                  CGPA
                </p>
                <p className="text-xl font-bold text-blue-600">{info.cgpa}</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-600 font-medium uppercase tracking-wide mb-2">
                  Year
                </p>
                <p className="text-base font-bold text-indigo-600">
                  {info.year}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* View Profile Button */}
        <button
          onClick={handleViewProfile}
          className={`mt-4 w-full py-2.5 rounded-xl font-semibold text-sm text-white transition-all transform hover:translate-y-[-2px] shadow-md hover:shadow-lg ${
            isStudent
              ? "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
              : "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
          }`}
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
