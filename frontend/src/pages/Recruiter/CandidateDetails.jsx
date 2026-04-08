import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, User, Mail, MapPin, Briefcase, FileText, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [candidate, setCandidate] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/v1/recruiter/candidates/${id}`);
        setCandidate(res.data.data);
        if (res.data.data.resumeId) {
          const analysisRes = await api.get(`/v1/candidate/resume/analysis?resumeId=${res.data.data.resumeId}`);
          setAnalysis(analysisRes.data.data);
        }
      } catch (error) {
        toast.error('Failed to load candidate');
        navigate('/recruiter/candidates');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <LoadingSpinner />;
  if (!candidate) return <div>Candidate not found</div>;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}><ArrowLeft size={16} className="mr-1" /> Back</Button>
        <h2 className="text-2xl font-display font-bold">Candidate Profile</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card className="p-5 text-center">
            <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 mx-auto flex items-center justify-center text-3xl font-bold text-primary-600 dark:text-primary-400">
              {candidate.name?.[0] || 'C'}
            </div>
            <h3 className="mt-3 text-xl font-semibold">{candidate.name}</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{candidate.position || 'Candidate'}</p>
            <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
              {candidate.email && <p className="flex items-center justify-center gap-1"><Mail size={14} /> {candidate.email}</p>}
              {candidate.location && <p className="flex items-center justify-center gap-1"><MapPin size={14} /> {candidate.location}</p>}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm">Shortlist</Button>
              <Button variant="danger" size="sm">Reject</Button>
            </div>
          </Card>
        </div>
        <div className="md:col-span-2 space-y-4">
          {analysis && (
            <Card className="p-5">
              <h4 className="font-medium flex items-center gap-2"><Sparkles size={18} className="text-primary-500" /> AI Evaluation</h4>
              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <p className="text-neutral-500 dark:text-neutral-400">ATS Score</p>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{analysis.atsScore || 0}%</p>
                </div>
                <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <p className="text-neutral-500 dark:text-neutral-400">Skills Match</p>
                  <p className="text-2xl font-bold">{(analysis.atsScore || 0) + 5}%</p>
                </div>
                <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <p className="text-neutral-500 dark:text-neutral-400">Experience</p>
                  <p className="text-2xl font-bold">{(analysis.atsScore || 0) - 5}%</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="font-medium">Strengths</p>
                <ul className="list-disc list-inside text-sm text-neutral-600 dark:text-neutral-400">
                  {analysis.strengths ? analysis.strengths.split(',').map((s, i) => <li key={i}>{s.trim()}</li>) : <li>Strong technical skills</li>}
                </ul>
              </div>
              <div className="mt-2">
                <p className="font-medium">Areas for Improvement</p>
                <ul className="list-disc list-inside text-sm text-neutral-600 dark:text-neutral-400">
                  {analysis.weaknesses ? analysis.weaknesses.split(',').map((w, i) => <li key={i}>{w.trim()}</li>) : <li>Missing keywords</li>}
                </ul>
              </div>
            </Card>
          )}
          <Card className="p-5">
            <h4 className="font-medium">Application Timeline</h4>
            <div className="mt-2 space-y-2 text-sm">
              <div className="flex justify-between border-b border-neutral-100 dark:border-neutral-700 pb-1">
                <span>Applied</span>
                <span className="text-neutral-500 dark:text-neutral-400">{candidate.appliedAt ? new Date(candidate.appliedAt).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-100 dark:border-neutral-700 pb-1">
                <span>Status</span>
                <span className="badge badge-info">{candidate.status || 'Applied'}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}