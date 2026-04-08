import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BarChart3, Sparkles, AlertCircle, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ResumeAnalysis() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const analysisRes = await api.get(`/v1/candidate/resume/analysis?resumeId=${id}`);
        setAnalysis(analysisRes.data.data);
        const resumeRes = await api.get(`/v1/candidate/resume/${id}`);
        setResume(resumeRes.data.data);
      } catch (error) {
        toast.error('Failed to load analysis');
        navigate('/candidate/resumes');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id, navigate]);

  if (loading) return <LoadingSpinner />;
  if (!analysis) return <div className="p-4">No analysis found for this resume.</div>;

  const categories = [
    { label: 'ATS Compatibility', score: analysis.atsScore || 0, max: 100 },
    { label: 'Skills Match', score: Math.min(100, (analysis.atsScore || 0) + 5), max: 100 },
    { label: 'Experience', score: Math.min(100, (analysis.atsScore || 0) - 5), max: 100 },
    { label: 'Education', score: Math.min(100, (analysis.atsScore || 0) + 2), max: 100 },
    { label: 'Formatting', score: Math.min(100, (analysis.atsScore || 0) + 3), max: 100 },
    { label: 'Keywords', score: Math.min(100, (analysis.atsScore || 0) + 1), max: 100 },
  ];

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate('/candidate/resumes')}>
          <ArrowLeft size={16} className="mr-1" /> Back
        </Button>
        <h2 className="text-2xl font-display font-bold">Resume Analysis</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card className="p-5 col-span-2">
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-4xl font-bold text-primary-600 dark:text-primary-400">
              {analysis.atsScore || 0}
            </div>
            <div>
              <p className="text-xl font-semibold">Overall ATS Score</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Based on job market analysis</p>
              <div className="flex items-center gap-2 mt-1">
                <Sparkles size={16} className="text-primary-500" />
                <span className="text-sm">AI-powered</span>
              </div>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <h4 className="font-medium mb-2">Quick Summary</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{analysis.summary || 'Your resume is well-structured but could improve on skills coverage.'}</p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card className="p-5">
          <h4 className="font-medium mb-3">Breakdown</h4>
          <div className="space-y-3">
            {categories.map((cat) => (
              <div key={cat.label}>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">{cat.label}</span>
                  <span className="font-medium">{cat.score}%</span>
                </div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2 mt-0.5">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${cat.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-4">
          <Card className="p-5">
            <h4 className="font-medium flex items-center gap-2"><CheckCircle className="text-success" size={18} /> Strengths</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
              {analysis.strengths ? analysis.strengths.split(',').map((s, i) => <li key={i}>• {s.trim()}</li>) : <li>• Strong technical skills</li>}
            </ul>
          </Card>
          <Card className="p-5">
            <h4 className="font-medium flex items-center gap-2"><AlertCircle className="text-warning" size={18} /> Areas to Improve</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
              {analysis.weaknesses ? analysis.weaknesses.split(',').map((w, i) => <li key={i}>• {w.trim()}</li>) : <li>• Missing relevant keywords</li>}
            </ul>
          </Card>
        </div>
      </div>

      <Card className="p-5">
        <h4 className="font-medium mb-2">Recommendations</h4>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{analysis.improvementSuggestions || 'Add more quantifiable achievements and relevant skills.'}</p>
        <Button variant="outline" size="sm" className="mt-3">Apply Recommendations</Button>
      </Card>
    </div>
  );
}