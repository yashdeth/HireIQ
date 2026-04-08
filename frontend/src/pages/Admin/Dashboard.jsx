import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Card } from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Users, Briefcase, FileText, Building, CheckCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/v1/admin/dashboard');
        setStats(res.data.data);
      } catch (error) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { icon: Users, label: 'Total Users', value: stats.totalUsers || 0, color: 'text-primary' },
    { icon: Users, label: 'Candidates', value: stats.totalCandidates || 0, color: 'text-secondary' },
    { icon: Briefcase, label: 'Recruiters', value: stats.totalRecruiters || 0, color: 'text-warning' },
    { icon: Building, label: 'Companies', value: stats.totalCompanies || 0, color: 'text-success' },
    { icon: FileText, label: 'Jobs', value: stats.totalJobs || 0, color: 'text-purple-600' },
    { icon: CheckCircle, label: 'Active Jobs', value: stats.totalActiveJobs || 0, color: 'text-emerald-600' },
  ];

  const registrationsData = stats.registrationsLast7Days
    ? Object.entries(stats.registrationsLast7Days).map(([date, count]) => ({ date, count }))
    : [];
  const applicationsData = stats.applicationsLast30Days
    ? Object.entries(stats.applicationsLast30Days).map(([date, count]) => ({ date, count }))
    : [];

  return (
    <div>
      <h2 className="text-2xl font-heading font-bold mb-6">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {cards.map((card, i) => (
          <Card key={i} className="flex items-center gap-4 p-4">
            <div className={`p-3 rounded-full bg-opacity-10 ${card.color} bg-primary`}>
              <card.icon size={24} className={card.color} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
              <p className="text-xl font-bold">{card.value}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Registrations (Last 7 Days)">
          {registrationsData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={registrationsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#2563EB" />
              </BarChart>
            </ResponsiveContainer>
          ) : <p>No data</p>}
        </Card>
        <Card title="Applications (Last 30 Days)">
          {applicationsData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={applicationsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#7C3AED" />
              </LineChart>
            </ResponsiveContainer>
          ) : <p>No data</p>}
        </Card>
      </div>
    </div>
  );
}