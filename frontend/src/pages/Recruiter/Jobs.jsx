import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchJobs, deleteJob, closeJob } from '../../redux/slices/jobSlice';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Plus, Edit, Trash2, XCircle, CheckCircle, Eye, MapPin, Briefcase, Clock } from 'lucide-react';

export default function RecruiterJobs() {
  const dispatch = useDispatch();
  const { jobs, loading, totalPages } = useSelector((state) => state.jobs);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchJobs({ page, size: 10, myJobs: true }));
  }, [dispatch, page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job? This cannot be undone.')) return;
    try {
      await dispatch(deleteJob(id)).unwrap();
      toast.success('Job deleted');
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleClose = async (id) => {
    try {
      await dispatch(closeJob(id)).unwrap();
      toast.success('Job closed');
    } catch (error) {
      toast.error('Close failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-display font-bold">My Jobs</h2>
        <Link to="/recruiter/jobs/create">
          <Button><Plus size={16} className="mr-1" /> Post New Job</Button>
        </Link>
      </div>
      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job.id} className="p-5 hover:shadow-elevated transition-shadow">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <span className={`badge ${job.status === 'OPEN' ? 'badge-success' : 'badge-error'}`}>
                    {job.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{job.company?.companyName || 'Your Company'}</p>
                <div className="flex flex-wrap gap-3 text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  {job.location && <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>}
                  {job.employmentType && <span className="flex items-center gap-1"><Briefcase size={14} /> {job.employmentType.replace('_', ' ')}</span>}
                  {job.applicationDeadline && <span className="flex items-center gap-1"><Clock size={14} /> Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}</span>}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {job.requiredSkills?.slice(0, 5).map((skill) => (
                    <span key={skill} className="badge badge-info text-xs">{skill}</span>
                  ))}
                </div>
                <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                  {job.applicationCount || 0} applicants
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
                <Link to={`/recruiter/applications?jobId=${job.id}`}>
                  <Button variant="outline" size="sm">Applicants</Button>
                </Link>
                {job.status === 'OPEN' && (
                  <>
                    <Link to={`/recruiter/jobs/edit/${job.id}`}>
                      <Button variant="outline" size="sm"><Edit size={14} /></Button>
                    </Link>
                    <Button variant="outline" size="sm" onClick={() => handleClose(job.id)}>
                      <XCircle size={14} className="text-warning" />
                    </Button>
                  </>
                )}
                <Button variant="danger" size="sm" onClick={() => handleDelete(job.id)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
        {jobs.length === 0 && (
          <Card className="p-8 text-center border-dashed">
            <p className="text-neutral-500 dark:text-neutral-400">No jobs posted yet. Create your first job posting.</p>
            <Link to="/recruiter/jobs/create"><Button className="mt-3">Post Job</Button></Link>
          </Card>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(p => Math.max(0, p - 1))}>
            Previous
          </Button>
          <span className="py-2 px-4 text-sm">Page {page + 1} of {totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
}