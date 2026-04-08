import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobs } from '../../redux/slices/jobSlice';
import { applyToJob } from '../../redux/slices/applicationSlice';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Search, MapPin, Briefcase, DollarSign, Clock, Sparkles, ChevronRight, Filter } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

export default function CandidateJobs() {
  const dispatch = useDispatch();
  const { jobs, loading, totalPages } = useSelector((state) => state.jobs);
  const [page, setPage] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const debouncedKeyword = useDebounce(keyword, 500);
  const debouncedLocation = useDebounce(location, 500);

  useEffect(() => {
    dispatch(fetchJobs({
      keyword: debouncedKeyword,
      location: debouncedLocation,
      employmentType,
      page,
      size: 10,
    }));
  }, [dispatch, debouncedKeyword, debouncedLocation, employmentType, page]);

  const handleApply = async (jobId) => {
    try {
      await dispatch(applyToJob({ jobId })).unwrap();
      toast.success('Application submitted');
    } catch (error) {
      toast.error(error || 'Application failed');
    }
  };

  if (loading && page === 0) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-display font-bold mb-6">Job Matching</h2>
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search jobs..."
              className="input pl-10"
            />
          </div>
        </div>
        <div className="flex-1 min-w-[150px]">
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="input"
          />
        </div>
        <div className="min-w-[150px]">
          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value)}
            className="input"
          >
            <option value="">All Types</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="REMOTE">Remote</option>
          </select>
        </div>
        <Button variant="outline" size="sm" className="self-end">Filters</Button>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job.id} className="p-5 hover:shadow-elevated transition-shadow">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <span className="badge badge-success text-xs">{(Math.floor(Math.random() * 20) + 70)}% Match</span>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{job.company?.companyName || 'Unknown Company'}</p>
                <div className="flex flex-wrap gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                  {job.location && <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>}
                  {job.employmentType && <span className="flex items-center gap-1"><Briefcase size={16} /> {job.employmentType.replace('_', ' ')}</span>}
                  {job.salaryMin && job.salaryMax && (
                    <span className="flex items-center gap-1"><DollarSign size={16} /> {job.salaryMin} – {job.salaryMax} {job.currency}</span>
                  )}
                  {job.applicationDeadline && (
                    <span className="flex items-center gap-1"><Clock size={16} /> Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {job.requiredSkills?.slice(0, 4).map((skill) => (
                    <span key={skill} className="badge badge-info text-xs">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 self-end md:self-center">
                <Button variant="outline" size="sm">View</Button>
                <Button size="sm" onClick={() => handleApply(job.id)}>Apply</Button>
              </div>
            </div>
          </Card>
        ))}
        {jobs.length === 0 && (
          <Card className="p-8 text-center border-dashed">
            <p className="text-neutral-500 dark:text-neutral-400">No jobs match your criteria. Try adjusting filters.</p>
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