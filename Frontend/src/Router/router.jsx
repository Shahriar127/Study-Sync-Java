import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import CourseContent from "../../Components/CourseContent";
import CourseFile from "../../Components/CourseFile";
import Draft from "../../Components/Draft";
import EnrolledDetails from "../../Components/EnrolledDetails";
import GradesDetails from "../../Components/GradesDetails";
import Login from "../../Components/Login";
import NewAnnouncement from "../../Components/NewAnnouncements";
import NewAssignment from "../../Components/NewAssignment";
import View from "../../Components/View";
import App from "../App";
import AdminPanel from "../Pages/AdminPanel";
import AiTutor from "../Pages/AiTutor";
import Announcements from "../Pages/Announcements";
import Assignment from "../Pages/Assignment";
import Calenders from "../Pages/Calender";
import Courses from "../Pages/Course";
import Dashboard from "../Pages/Dashboard";
import EBook from "../Pages/EBook";
import Enrolled from "../Pages/Enrolled";
import FAQ from "../Pages/FAQ";
import Files from "../Pages/Files";
import Grades from "../Pages/Grades";
import History from "../Pages/History";
import Home from "../Pages/Home";
import Marks from "../Pages/Marks";
import Messages from "../Pages/Messages";
import Notes from "../Pages/Notes";
import Profile from "../Pages/Profile";
import Questions from "../Pages/Questions";
import RecentActivities from "../Pages/RecentActivities";
import Routine from "../Pages/Routine";
import SmartSearch from "../Pages/SmartSearch";
import Syllabus from "../Pages/Syllabus";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Login />} />
      <Route path="/app" element={<App />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="ebook" element={<EBook />} />
        <Route path="routine" element={<Routine />} />
        <Route path="questions" element={<Questions />} />
        <Route path="ai-tutor" element={<AiTutor />} />
        <Route path="notes" element={<Notes />} />
        <Route path="search" element={<SmartSearch />} />
        <Route path="profile" element={<Profile />} />
        <Route path="courses" element={<Courses />}>
          <Route path="assignment" element={<Assignment />} />
          <Route path="draft" element={<Draft />} />
          <Route index element={<Home />} />
          <Route path="files" element={<Files />} />
          <Route path="files/:courseCode" element={<CourseFile />} />
          <Route path="details" element={<View />} />
          <Route path="syllabus" element={<Syllabus />} />
          <Route path="syllabus/:courseCode" element={<CourseContent />} />
          <Route path="grades" element={<Grades />} />
          <Route path="grades/:courseCode" element={<GradesDetails />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="createassignment" element={<NewAssignment />} />
          <Route path="createannouncement" element={<NewAnnouncement />} />
          <Route path="enrolled" element={<Enrolled />} />
          <Route path="enrolled/:courseCode" element={<EnrolledDetails />} />
          <Route path="marks" element={<Marks />} />
        </Route>
        <Route path="calender" element={<Calenders />} />
        <Route path="activity" element={<RecentActivities />} />
        <Route path="history" element={<History />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="messages" element={<Messages />} />
        <Route path="admin" element={<AdminPanel />} />
      </Route>
    </>
  )
);

export default router;
