import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search, Eye, User, Mail, MapPin } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function RecruiterCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await api.get('/v1/recruiter/candidates', { params: { search, page, size: 10 } });
        setCandidates(res.data.data.content || []);
        setTotalPages(res.data.data.totalPages || 1);
      } catch (error) {
        toast.error('Failed to fetch candidates');
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, [search, page]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-display font-bold">Candidates</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates..."
            className="input pl-10"
          />
        </div>
      </div>
      <div className="space-y-3">
        {candidates.map((candidate) => (
          <Card key={candidate.id} className="p-4 flex flex-col md:flex-row justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-300 font-medium text-sm">
                {candidate.name?.[0] || 'C'}
              </div>
              <div>
                <Link to={`/recruiter/candidates/${candidate.id}`} className="font-medium hover:text-primary-500">{candidate.name}</Link>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{candidate.position}</p>
                <div className="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {candidate.email && <span className="flex items-center gap-1"><Mail size={12} /> {candidate.email}</span>}
                  {candidate.location && <span className="flex items-center gap-1"><MapPin size={12} /> {candidate.location}</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 self-start md:self-center">
              <span className="badge badge-info">Match: {candidate.score || 0}%</span>
              <Link to={`/recruiter/candidates/${candidate.id}`}>
                <Button variant="outline" size="sm"><Eye size={14} /></Button>
              </Link>
            </div>
          </Card>
        ))}
        {candidates.length === 0 && (
          <Card className="p-8 text-center border-dashed">
            <p className="text-neutral-500 dark:text-neutral-400">No candidates found.</p>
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