import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  FileText, Briefcase, MessageSquare, Award, TrendingUp, 
  Calendar, Clock, Sparkles, ChevronRight, User, 
  CheckCircle, AlertCircle 
} from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CandidateDashboard() {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    resumeScore: 0,
    profileCompletion: 0,
    jobsMatched: 0,
    applications: 0,
    interviews: 0,
    nextAction: null,
    recommendedJobs: [],
    upcomingInterview: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch resume analysis
        let resumeScore = 0;
        try {
          const resumeRes = await api.get('/v1/candidate/resume');
          if (resumeRes.data.data) {
            const analysisRes = await api.get(`/v1/candidate/resume/analysis?resumeId=${resumeRes.data.data.id}`);
            resumeScore = analysisRes.data.data?.atsScore || 0;
          }
        } catch {}

        // Fetch applications count
        let applications = 0;
        try {
          const appRes = await api.get('/v1/candidate/applications?page=0&size=1');
          applications = appRes.data.data?.totalElements || 0;
        } catch {}

        // Fetch interviews count
        let interviews = 0;
        try {
          const intRes = await api.get('/v1/candidate/interviews?page=0&size=1');
          interviews = intRes.data.data?.totalElements || 0;
        } catch {}

        // Fetch recommended jobs (simplified)
        let recommendedJobs = [];
        try {
          const jobsRes = await api.get('/v1/jobs?page=0&size=3');
          recommendedJobs = jobsRes.data.data?.content || [];
        } catch {}

        setStats({
          resumeScore,
          profileCompletion: 65, // mock for now
          jobsMatched: 8,
          applications,
          interviews,
          nextAction: 'Improve your resume skills section',
          recommendedJobs,
          upcomingInterview: null,
        });
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-display font-bold">{greeting()}, {user?.firstName}.</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Here's your career readiness snapshot.</p>
        </div>
        <Button variant="outline" size="sm" className="mt-2 md:mt-0">
          <Sparkles size={16} className="mr-1" /> Improve Resume
        </Button>
      </div>

      {/* Resume Score & Profile Completion */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="flex items-center gap-4 p-5">
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 -rotate-90">
              <circle cx="40" cy="40" r="32" stroke="currentColor" strokeWidth="6" fill="none" className="text-neutral-200 dark:text-neutral-700" />
              <circle cx="40" cy="40" r="32" stroke="currentColor" strokeWidth="6" fill="none" className="text-primary-500" strokeDasharray={`${(stats.resumeScore / 100) * 201} 201`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-primary-600 dark:text-primary-400">{stats.resumeScore}</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Resume Score</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">ATS compatibility</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-5">
          <div className="w-20 h-20 rounded-full border-4 border-primary-200 dark:border-primary-800 flex items-center justify-center text-2xl font-bold text-primary-600 dark:text-primary-400">
            {stats.profileCompletion}%
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Profile Completion</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Add skills & experience</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-5">
          <div className="flex flex-col">
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Recommended Next Action</p>
            <p className="text-sm mt-1">{stats.nextAction}</p>
            <Button variant="ghost" size="sm" className="mt-1 text-primary-500 p-0 h-auto">View Recommendations <ChevronRight size={16} /></Button>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 flex items-center gap-3">
          <Briefcase className="text-primary-500" size={20} />
          <div>
            <p className="text-2xl font-bold">{stats.jobsMatched}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Jobs Matched</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <FileText className="text-primary-500" size={20} />
          <div>
            <p className="text-2xl font-bold">{stats.applications}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Applications</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <MessageSquare className="text-primary-500" size={20} />
          <div>
            <p className="text-2xl font-bold">{stats.interviews}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Interviews</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <Award className="text-primary-500" size={20} />
          <div>
            <p className="text-2xl font-bold">4</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Strengths</p>
          </div>
        </Card>
      </div>

      {/* Recommended Jobs */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recommended Jobs</h3>
          <Button variant="ghost" size="sm">View All <ChevronRight size={16} /></Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.recommendedJobs.length > 0 ? stats.recommendedJobs.map((job) => (
            <Card key={job.id} className="p-4">
              <h4 className="font-semibold text-base">{job.title}</h4>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{job.company?.companyName || 'Unknown Company'}</p>
              <div className="flex items-center gap-2 mt-1 text-xs text-neutral-500">
                <span>{job.location || 'Remote'}</span>
                <span>•</span>
                <span>{job.employmentType?.replace('_', ' ')}</span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <span className="badge badge-success">{Math.floor(Math.random() * 20 + 70)}% Match</span>
              </div>
              <Button variant="outline" size="sm" className="mt-3 w-full">View Job</Button>
            </Card>
          )) : (
            <p className="text-neutral-500 dark:text-neutral-400">No recommendations yet. Upload a resume to get started.</p>
          )}
        </div>
      </div>

      {/* Upcoming Interview / Empty State */}
      {!stats.upcomingInterview ? (
        <Card className="p-6 text-center border border-dashed border-neutral-300 dark:border-neutral-600">
          <MessageSquare className="mx-auto text-neutral-400" size={32} />
          <h4 className="mt-2 font-medium">No upcoming interviews</h4>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Practice with AI mock interviews to prepare.</p>
          <Button className="mt-3">Start Mock Interview</Button>
        </Card>
      ) : (
        // If we had upcoming interview, show it here
        <Card className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Calendar className="text-primary-500" size={24} />
            <div>
              <p className="font-medium">{stats.upcomingInterview.role} at {stats.upcomingInterview.company}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{stats.upcomingInterview.date} at {stats.upcomingInterview.time}</p>
            </div>
          </div>
          <Button variant="outline" size="sm">Prepare</Button>
        </Card>
      )}
    </div>
  );
}