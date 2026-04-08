import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { Card } from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { CheckCircle, XCircle, Trash2, Shield } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/v1/admin/users', { params: { page, size: 10 } });
        setUsers(res.data.data.content);
        setTotalPages(res.data.data.totalPages);
      } catch (error) {
        toast.error('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [page]);

  const handleApprove = async (id) => {
    try {
      await api.put(`/v1/admin/recruiters/${id}/approve`);
      toast.success('Recruiter approved');
      setUsers(prev => prev.map(u => u.id === id ? { ...u, enabled: true, emailVerified: true } : u));
    } catch (error) {
      toast.error('Approval failed');
    }
  };

  const handleSuspend = async (id) => {
    try {
      await api.put(`/v1/admin/users/${id}/suspend`);
      toast.success('User suspended');
      setUsers(prev => prev.map(u => u.id === id ? { ...u, accountNonLocked: false } : u));
    } catch (error) {
      toast.error('Suspend failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await api.delete(`/v1/admin/users/${id}`);
      toast.success('User deleted');
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-heading font-bold mb-6">User Management</h2>
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b dark:border-slate-700">
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Role</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b dark:border-slate-700">
                <td className="py-2">{user.firstName} {user.lastName}</td>
                <td className="py-2">{user.email}</td>
                <td className="py-2">{user.role}</td>
                <td className="py-2">
                  {user.enabled && user.emailVerified && user.accountNonLocked ? (
                    <span className="text-success flex items-center gap-1"><CheckCircle size={14} /> Active</span>
                  ) : (
                    <span className="text-error flex items-center gap-1"><XCircle size={14} /> Inactive</span>
                  )}
                </td>
                <td className="py-2 flex gap-2">
                  {user.role === 'RECRUITER' && !user.enabled && (
                    <Button variant="outline" size="sm" onClick={() => handleApprove(user.id)}>
                      <CheckCircle size={14} className="mr-1" /> Approve
                    </Button>
                  )}
                  {user.accountNonLocked ? (
                    <Button variant="danger" size="sm" onClick={() => handleSuspend(user.id)}>
                      <XCircle size={14} className="mr-1" /> Suspend
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => handleSuspend(user.id)}>
                      <Shield size={14} className="mr-1" /> Unsuspend
                    </Button>
                  )}
                  <Button variant="danger" size="sm" onClick={() => handleDelete(user.id)}>
                    <Trash2 size={14} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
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