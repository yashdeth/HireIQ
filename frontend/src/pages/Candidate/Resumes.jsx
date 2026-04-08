import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FileText, Upload, Trash2, CheckCircle, AlertCircle, Download, Sparkles } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CandidateResumes() {
  const [resumes, setResumes] = useState([]);
  const [activeResume, setActiveResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    setLoading(true);
    try {
      const historyRes = await api.get('/v1/candidate/resume/history');
      setResumes(historyRes.data.data || []);
      try {
        const activeRes = await api.get('/v1/candidate/resume');
        setActiveResume(activeRes.data.data);
        if (activeRes.data.data) {
          const analysisRes = await api.get(`/v1/candidate/resume/analysis?resumeId=${activeRes.data.data.id}`);
          setAnalysis(analysisRes.data.data);
        }
      } catch {}
    } catch (error) {
      toast.error('Failed to load resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!file.type.includes('pdf')) {
      toast.error('Only PDF files are allowed');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);
    try {
      const res = await api.post('/v1/candidate/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Resume uploaded successfully');
      await fetchResumes();
      // Navigate to analysis
      if (res.data.data) {
        navigate(`/candidate/resume/analysis/${res.data.data.id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume?')) return;
    try {
      await api.delete(`/v1/candidate/resume/${id}`);
      toast.success('Resume deleted');
      fetchResumes();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleAnalyze = async (id) => {
    navigate(`/candidate/resume/analysis/${id}`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-display font-bold mb-6">Resume</h2>
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="flex-1">
          <div className="card p-8 text-center border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-primary-400 transition-colors">
            <Upload className="mx-auto text-neutral-400" size={40} />
            <p className="mt-2 font-medium">Upload your resume</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">PDF or DOCX, max 10MB</p>
            <label className="mt-4 inline-block btn-primary px-6 py-2 rounded-lg cursor-pointer">
              {uploading ? 'Uploading...' : 'Choose File'}
              <input type="file" accept=".pdf,.docx" onChange={handleUpload} className="hidden" disabled={uploading} />
            </label>
          </div>
        </div>
        {activeResume && analysis && (
          <div className="flex-1">
            <Card className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {analysis.atsScore || 0}
                </div>
                <div className="flex-1">
                  <p className="font-medium">Resume Score</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Based on ATS compatibility</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={() => handleAnalyze(activeResume.id)}>
                    <Sparkles size={14} className="mr-1" /> View Full Analysis
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      <h3 className="text-lg font-semibold mb-3">Resume History</h3>
      <div className="space-y-3">
        {resumes.map((resume) => (
          <Card key={resume.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <FileText className="text-primary-500" size={20} />
              <div>
                <p className="font-medium">{resume.originalFileName}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Uploaded {new Date(resume.uploadDate).toLocaleDateString()} • {(resume.fileSize / 1024).toFixed(0)} KB
                </p>
              </div>
              {resume.active && (
                <span className="badge badge-success ml-2">Active</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => handleAnalyze(resume.id)}>
                Analyze
              </Button>
              {!resume.active && (
                <Button variant="danger" size="sm" onClick={() => handleDelete(resume.id)}>
                  <Trash2 size={14} />
                </Button>
              )}
            </div>
          </Card>
        ))}
        {resumes.length === 0 && (
          <p className="text-neutral-500 dark:text-neutral-400">No resumes uploaded yet.</p>
        )}
      </div>
    </div>
  );
}