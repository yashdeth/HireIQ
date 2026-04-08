import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BarChart3, Users, Briefcase, FileText, CheckCircle, XCircle, Clock, Sparkles, ChevronRight } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function RecruiterDashboard() {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    openJobs: 0,
    totalApplicants: 0,
    shortlisted: 0,
    interviews: 0,
    recentCandidates: [],
    pipeline: { Applied: 0, Screening: 0, Interview: 0, Shortlisted: 0, Hired: 0 },
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/v1/recruiter/dashboard');
        const data = res.data.data;
        setStats({
          openJobs: data.openJobs || 0,
          totalApplicants: data.totalApplications || 0,
          shortlisted: data.shortlisted || 0,
          interviews: data.totalInterviews || 0,
          recentCandidates: data.recentCandidates || [],
          pipeline: data.pipeline || { Applied: 0, Screening: 0, Interview: 0, Shortlisted: 0, Hired: 0 },
        });
      } catch (error) {
        console.error('Error fetching dashboard', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { icon: Briefcase, label: 'Open Jobs', value: stats.openJobs, color: 'text-primary-500' },
    { icon: Users, label: 'Total Applicants', value: stats.totalApplicants, color: 'text-secondary-500' },
    { icon: CheckCircle, label: 'Shortlisted', value: stats.shortlisted, color: 'text-success' },
    { icon: MessageSquare, label: 'Interviews', value: stats.interviews, color: 'text-warning' },
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold">Recruiter Dashboard</h2>
        <Link to="/recruiter/jobs/create">
          <Button className="mt-2 md:mt-0"><Sparkles size={16} className="mr-1" /> Post New Job</Button>
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {cards.map((card, i) => (
          <Card key={i} className="flex items-center gap-3 p-4">
            <card.icon className={card.color} size={24} />
            <div>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">{card.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-5">
          <h4 className="font-medium mb-3">Candidate Pipeline</h4>
          <div className="space-y-2">
            {Object.entries(stats.pipeline).map(([stage, count]) => (
              <div key={stage} className="flex items-center justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">{stage}</span>
                <span className="font-medium">{count}</span>
                <div className="flex-1 mx-3 h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full">
                  <div className="h-1.5 bg-primary-500 rounded-full" style={{ width: `${Math.min(100, (count / 20) * 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h4 className="font-medium mb-3">Recent Candidates</h4>
          {stats.recentCandidates.length > 0 ? stats.recentCandidates.slice(0, 4).map((candidate) => (
            <div key={candidate.id} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
              <div>
                <p className="text-sm font-medium">{candidate.name}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{candidate.position}</p>
              </div>
              <span className="badge badge-info text-xs">{candidate.score}% match</span>
            </div>
          )) : <p className="text-sm text-neutral-500 dark:text-neutral-400">No recent candidates</p>}
        </Card>
      </div>
    </div>
  );
}