import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BarChart3, Check, X } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CompareCandidates() {
  const [searchParams] = useSearchParams();
  const ids = searchParams.get('ids')?.split(',') || [];
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ids.length < 2) {
      toast.error('Select at least two candidates to compare');
      setLoading(false);
      return;
    }
    const fetchData = async () => {
      try {
        const promises = ids.map(id => api.get(`/v1/recruiter/candidates/${id}`));
        const responses = await Promise.all(promises);
        setCandidates(responses.map(r => r.data.data));
      } catch (error) {
        toast.error('Failed to load candidates');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [ids]);

  if (loading) return <LoadingSpinner />;
  if (candidates.length < 2) return <div>Select at least two candidates to compare.</div>;

  const attributes = [
    { key: 'score', label: 'Overall Score' },
    { key: 'skills', label: 'Skills Match' },
    { key: 'experience', label: 'Experience' },
    { key: 'education', label: 'Education' },
    { key: 'interview', label: 'Interview Score' },
    { key: 'communication', label: 'Communication' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-display font-bold mb-6">Candidate Comparison</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-neutral-50 dark:bg-neutral-800">
              <th className="p-3 text-left font-medium text-neutral-500 dark:text-neutral-400">Attribute</th>
              {candidates.map((c, i) => (
                <th key={i} className="p-3 text-center font-medium">{c.name || `Candidate ${i+1}`}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attributes.map((attr) => (
              <tr key={attr.key} className="border-t border-neutral-200 dark:border-neutral-700">
                <td className="p-3 font-medium">{attr.label}</td>
                {candidates.map((c, i) => {
                  const value = c[attr.key] || 0;
                  const isHighest = candidates.every(c2 => (c2[attr.key] || 0) <= value);
                  return (
                    <td key={i} className={`p-3 text-center ${isHighest ? 'text-success font-medium' : ''}`}>
                      {typeof value === 'number' ? `${value}%` : value || '—'}
                      {isHighest && <Check size={14} className="inline ml-1 text-success" />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}