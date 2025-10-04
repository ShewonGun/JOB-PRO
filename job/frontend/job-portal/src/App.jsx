import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LandingPage from "./pages/LandingPage/LandingPage";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import JobSeekerDashboard from "./pages/JobSeeker/JobSeekerDashboard";
import JobDetails from "./pages/JobSeeker/JobDetails";
import SavedJobs from "./pages/JobSeeker/SavedJobs";
import UserProfile from "./pages/JobSeeker/UserProfile";
import EmployerDashboard from "./pages/Employer/EmployerDashboard";
import JobPostingForm from "./pages/Employer/JobPostingForm";
import ManageJobs from "./pages/Employer/ManageJobs";
import ApplicationViewer from "./pages/Employer/ApplicationViewer";
import EmployerProfilePage from "./pages/Employer/EmployerProfilePage";
import ProtectedRoute from "./routes/ProtectedRoute";
import ResumeDashboard from "./resume/pages/Home/ResumeDashboard";
import EditResume from "./resume/pages/ResumeUpate/EditResume";
import AiDashboard from "./AI/pages/AiDashboard";
import InterviewPrep from "./AI/pages/InterviewPrep";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          {/*Public Routes*/}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route path="/find-jobs" element={<JobSeekerDashboard />} />
          <Route path="job/:jobId" element={<JobDetails />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/profile" element={<UserProfile />} />

          {/*Protected Routes*/}
          <Route element={<ProtectedRoute requiredRole="employer" />}>
            <Route path="/employer-dashboard" element={<EmployerDashboard />} />
            <Route path="/post-job" element={<JobPostingForm />} />
            <Route path="/manage-jobs" element={<ManageJobs />} />
            <Route path="/applicants" element={<ApplicationViewer />} />
            <Route path="/company-profile" element={<EmployerProfilePage />} />
          </Route>

          {/*Catch-all Route*/}
          <Route path="*" element={<Navigate to="/" replace />} />


          {/* Resume Routes */}
          <Route path="resume/resume-dashboard" element={<ResumeDashboard />} />
          <Route path="resume/:resumeId" element={<EditResume />} />

          {/* AI Routes */}
          <Route path="/ai-dashboard" element={<AiDashboard />} />
          <Route path="/interview-prep/:sessionId" element={<InterviewPrep />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
          position: "top-center",
          duration: 3000,
        }}
      />
    </div>
  );
};

export default App;
