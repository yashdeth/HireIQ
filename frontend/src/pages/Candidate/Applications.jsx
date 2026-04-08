import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApplications, withdrawApplication } from '../../redux/slices/applicationSlice';
import toast from 'react-hot-toast';
import { Card } from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const statusColors = {
  APPLIED: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  UNDER_REVIEW: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  SHORTLISTED: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  INTERVIEW_SCHEDULED: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  REJECTED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  SELECTED: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300',
  WITHDRAWN: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export default function CandidateApplications() {
  const dispatch = useDispatch();
  const { applications, loading, totalPages } = useSelector((state) => state.applications);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchApplications({ page, size: 10 }));
  }, [dispatch, page]);

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this application?')) return;
    try {
      await dispatch(withdrawApplication(id)).unwrap();
      toast.success('Application withdrawn');
    } catch (error) {
      toast.error('Withdrawal failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-heading font-bold mb-6">My Applications</h2>
      <div className="space-y-4">
        {applications.map((app) => (
          <Card key={app.id} className="p-4">
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h3 className="text-xl font-bold">{app.jobTitle}</h3>
                <p className="text-sm text-gray-500">Applied on {new Date(app.appliedAt).toLocaleDateString()}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${statusColors[app.status] || 'bg-gray-100'}`}>
                    {app.status.replace('_', ' ')}
                  </span>
                  {app.atsScore && <span className="text-xs">ATS Score: {app.atsScore}%</span>}
                  {app.interviewScore && <span className="text-xs">Interview Score: {app.interviewScore}%</span>}
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-2">
                {app.status !== 'WITHDRAWN' && app.status !== 'REJECTED' && app.status !== 'SELECTED' && (
                  <Button variant="danger" size="sm" onClick={() => handleWithdraw(app.id)}>
                    Withdraw
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
        {applications.length === 0 && <p className="text-gray-500">No applications yet.</p>}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 0}
            onClick={() => setPage(p => Math.max(0, p - 1))}
          >
            Previous
          </Button>
          <span className="py-2 px-4">Page {page + 1} of {totalPages}</span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages - 1}
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}