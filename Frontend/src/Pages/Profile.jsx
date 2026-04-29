import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import StudentProfile from "../../Components/StudentProfile";
import TeacherProfile from "../../Components/TeacherProfile";

const Profile = () => {
  const location = useLocation();
  const user = useSelector((state) => state.logIn.user);
  const isTeacher = location.state?.isTeacher ?? user.role !== 0; // Default to teacher if no state
  const userInfo = location.state?.userInfo;
  const userId = location.state?.userId;

  return (
    <div>
      {isTeacher ? (
        <TeacherProfile userId={userId} userInfo={userInfo} />
      ) : (
        <StudentProfile userId={userId} userInfo={userInfo} />
      )}
    </div>
  );
};

export default Profile;
