import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApplications, updateApplicationStatus } from '../../redux/slices/applicationSlice';
import toast from 'react-hot-toast';
import { Card } from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Download, CheckCircle, XCircle, Eye } from 'lucide-react';

const statusOptions = ['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'REJECTED', 'SELECTED'];

export default function RecruiterApplications() {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get('jobId');
  const dispatch = useDispatch();
  const { applications, loading, totalPages } = useSelector((state) => state.applications);
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const params = { page, size: 10 };
    if (jobId) params.jobId = jobId;
    if (statusFilter) params.status = statusFilter;
    dispatch(fetchApplications(params));
  }, [dispatch, page, jobId, statusFilter]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await dispatch(updateApplicationStatus({ id, status })).unwrap();
      toast.success('Status updated');
    } catch (error) {
      toast.error('Update failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-heading font-bold mb-6">Applications {jobId ? `for Job #${jobId}` : ''}</h2>
      <div className="mb-4 flex flex-wrap gap-4">
        <div className="w-48">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
          >
            <option value="">All Statuses</option>
            {statusOptions.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
        </div>
      </div>
      <div className="space-y-4">
        {applications.map((app) => (
          <Card key={app.id} className="p-4">
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h3 className="text-xl font-bold">{app.candidateName}</h3>
                <p className="text-sm text-gray-500">Applied for: {app.jobTitle}</p>
                <p className="text-sm text-gray-500">Applied on: {new Date(app.appliedAt).toLocaleDateString()}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${app.status === 'SHORTLISTED' ? 'bg-green-100 text-green-800' : app.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                    {app.status.replace('_', ' ')}
                  </span>
                  {app.atsScore && <span className="text-xs">ATS: {app.atsScore}%</span>}
                  {app.interviewScore && <span className="text-xs">Interview: {app.interviewScore}%</span>}
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex flex-wrap items-center gap-2">
                <select
                  value={app.status}
                  onChange={(e) => handleStatusUpdate(app.id, e.target.value)}
                  className="px-2 py-1 border rounded-lg dark:bg-slate-700 dark:border-slate-600 text-sm"
                >
                  {statusOptions.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
                <Button variant="outline" size="sm" onClick={() => window.open(`/api/v1/resume/download/${app.resumeId}`, '_blank')}>
                  <Download size={16} />
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.open(`/api/v1/candidate/resume/analysis?resumeId=${app.resumeId}`, '_blank')}>
                  <Eye size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
        {applications.length === 0 && <p className="text-gray-500">No applications found.</p>}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(p => Math.max(0, p - 1))}>
            Previous
          </Button>
          <span className="py-2 px-4">Page {page + 1} of {totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
}