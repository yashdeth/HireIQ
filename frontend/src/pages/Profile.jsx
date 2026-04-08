import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { User, Mail, Briefcase, MapPin, Save } from 'lucide-react';

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const endpoint = user?.role === 'CANDIDATE' ? '/v1/candidate/profile' : '/v1/recruiter/profile';
        const res = await api.get(endpoint);
        reset(res.data.data);
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user, reset]);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const endpoint = user?.role === 'CANDIDATE' ? '/v1/candidate/profile' : '/v1/recruiter/profile';
      await api.put(endpoint, data);
      toast.success('Profile updated');
    } catch (error) {
      toast.error('Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-display font-bold mb-6">Profile & Settings</h2>
      <Card className="p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-2xl font-bold text-primary-600 dark:text-primary-400">
              {user?.firstName?.[0] || 'U'}
            </div>
            <div>
              <p className="font-medium">{user?.firstName} {user?.lastName}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="firstName">First Name</label>
              <Input id="firstName" {...register('firstName')} />
            </div>
            <div>
              <label className="label" htmlFor="lastName">Last Name</label>
              <Input id="lastName" {...register('lastName')} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <Input id="email" {...register('email')} disabled />
          </div>
          <div>
            <label className="label" htmlFor="headline">Headline</label>
            <Input id="headline" {...register('headline')} placeholder="e.g., Software Engineer" />
          </div>
          <div>
            <label className="label" htmlFor="bio">Bio</label>
            <textarea id="bio" rows="4" className="input" {...register('bio')} placeholder="Tell us about yourself" />
          </div>
          {user?.role === 'RECRUITER' && (
            <>
              <div>
                <label className="label" htmlFor="company">Company</label>
                <Input id="company" {...register('company')} />
              </div>
              <div>
                <label className="label" htmlFor="designation">Designation</label>
                <Input id="designation" {...register('designation')} />
              </div>
            </>
          )}
          <Button type="submit" className="w-full" loading={saving}>
            <Save size={16} className="mr-1" /> Save Changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
