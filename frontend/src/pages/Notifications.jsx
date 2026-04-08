import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react';
import api from '../api/axios';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Notifications() {
  const { user } = useSelector((state) => state.auth);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/v1/notifications', { params: { page, size: 10 } });
        setNotifications(res.data.data.content || []);
        setTotalPages(res.data.data.totalPages || 1);
      } catch (error) {
        toast.error('Failed to load notifications');
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [page]);

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/v1/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
      toast.success('Marked as read');
    } catch (error) {
      toast.error('Failed to mark read');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put('/v1/notifications/mark-all-read');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      toast.success('All notifications marked as read');
    } catch (error) {
      toast.error('Failed to mark all as read');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/v1/notifications/${id}`);
      setNotifications(prev => prev.filter(n => n.id !== id));
      toast.success('Deleted');
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-display font-bold">Notifications</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}><CheckCheck size={14} className="mr-1" /> Mark All Read</Button>
        </div>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => (
          <Card key={n.id} className={`p-4 flex items-start justify-between ${!n.read ? 'border-l-4 border-primary-500' : ''}`}>
            <div>
              <p className="font-medium">{n.title}</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{n.message}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-1">
              {!n.read && (
                <Button variant="ghost" size="sm" onClick={() => handleMarkRead(n.id)}>
                  <Check size={14} />
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => handleDelete(n.id)}>
                <Trash2 size={14} className="text-error" />
              </Button>
            </div>
          </Card>
        ))}
        {notifications.length === 0 && (
          <Card className="p-8 text-center border-dashed">
            <Bell className="mx-auto text-neutral-400" size={32} />
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">No notifications yet</p>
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