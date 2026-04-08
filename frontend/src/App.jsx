import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';

// Pages
import Landing from './pages/Landing/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from './pages/Auth/ResetPassword';
import Unauthorized from './pages/Error/Unauthorized';
import NotFound from './pages/Error/NotFound';

// Candidate
import CandidateDashboard from './pages/Candidate/Dashboard';
import CandidateProfile from './pages/Candidate/Profile';
import CandidateResumes from './pages/Candidate/Resumes';
import ResumeAnalysis from './pages/Candidate/ResumeAnalysis';
import CandidateJobs from './pages/Candidate/Jobs';
import CandidateApplications from './pages/Candidate/Applications';
import CandidateInterviews from './pages/Candidate/Interviews';
import InterviewSession from './pages/Candidate/InterviewSession';
import InterviewSetup from './pages/Candidate/InterviewSetup';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

// Recruiter
import RecruiterDashboard from './pages/Recruiter/Dashboard';
import RecruiterJobs from './pages/Recruiter/Jobs';
import CreateJob from './pages/Recruiter/CreateJob';
import EditJob from './pages/Recruiter/EditJob';
import RecruiterApplications from './pages/Recruiter/Applications';
import RecruiterCandidates from './pages/Recruiter/Candidates';
import CandidateDetails from './pages/Recruiter/CandidateDetails';
import CompareCandidates from './pages/Recruiter/CompareCandidates';

// Admin
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>

        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />

        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Candidate routes */}
        <Route element={<ProtectedRoute allowedRoles={['CANDIDATE']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/candidate" element={<CandidateDashboard />} />
            <Route path="/candidate/profile" element={<CandidateProfile />} />
            <Route path="/candidate/resumes" element={<CandidateResumes />} />
            <Route path="/candidate/resume/analysis/:id" element={<ResumeAnalysis />} />
            <Route path="/candidate/jobs" element={<CandidateJobs />} />
            <Route path="/candidate/applications" element={<CandidateApplications />} />
            <Route path="/candidate/interviews" element={<CandidateInterviews />} />
            <Route path="/candidate/interview/:id" element={<InterviewSession />} />
            <Route path="/candidate/interview/setup" element={<InterviewSetup />} />
            <Route path="/candidate/notifications" element={<Notifications />} />
            <Route path="/candidate/settings" element={<Profile />} />
          </Route>
        </Route>

        {/* Recruiter routes */}
        <Route element={<ProtectedRoute allowedRoles={['RECRUITER']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
            <Route path="/recruiter/jobs/create" element={<CreateJob />} />
            <Route path="/recruiter/jobs/edit/:id" element={<EditJob />} />
            <Route path="/recruiter/applications" element={<RecruiterApplications />} />
            <Route path="/recruiter/candidates" element={<RecruiterCandidates />} />
            <Route path="/recruiter/candidates/:id" element={<CandidateDetails />} />
            <Route path="/recruiter/compare" element={<CompareCandidates />} />
            <Route path="/recruiter/notifications" element={<Notifications />} />
            <Route path="/recruiter/settings" element={<Profile />} />
          </Route>
        </Route>

        {/* Admin routes */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/notifications" element={<Notifications />} />
            <Route path="/admin/settings" element={<Profile />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;