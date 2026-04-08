import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { Card } from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Calendar, CheckCircle, Clock, PlayCircle } from 'lucide-react';

export default function CandidateInterviews() {
  const { user } = useSelector((state) => state.auth);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await api.get('/v1/candidate/interviews');
        setInterviews(res.data.data.content || []);
      } catch (error) {
        toast.error('Failed to fetch interviews');
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, []);

  const handleGenerate = async () => {
    try {
      const res = await api.post('/v1/candidate/interviews/generate', { difficulty: 'MEDIUM', questionCount: 5 });
      toast.success('Interview generated');
      setInterviews(prev => [res.data.data, ...prev]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Generation failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-heading font-bold">My Interviews</h2>
        <Button onClick={handleGenerate}>Generate New Interview</Button>
      </div>
      <div className="space-y-4">
        {interviews.map((interview) => (
          <Card key={interview.id} className="p-4">
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h3 className="text-xl font-bold">{interview.interviewTitle}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(interview.generatedAt).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1"><Clock size={16} /> {interview.durationInMinutes} min</span>
                  {interview.totalScore !== null && (
                    <span className="flex items-center gap-1"><CheckCircle size={16} /> Score: {interview.totalScore}%</span>
                  )}
                  {interview.completedAt && <span className="text-success">Completed</span>}
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-2">
                <Link to={`/candidate/interview/${interview.id}`}>
                  <Button variant="outline" size="sm">
                    {interview.completedAt ? 'View Report' : <><PlayCircle size={16} className="mr-1" /> Continue</>}
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
        {interviews.length === 0 && <p className="text-gray-500">No interviews yet. Generate one to start practicing.</p>}
      </div>
    </div>
  );
}