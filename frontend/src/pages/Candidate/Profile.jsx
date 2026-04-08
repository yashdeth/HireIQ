import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { Card } from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CandidateProfile() {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/v1/candidate/profile');
        reset(res.data.data);
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [reset]);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await api.put('/v1/candidate/profile', data);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="text-2xl font-heading font-bold mb-6">My Profile</h2>
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">First Name</label>
              <input {...register('firstName')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium">Last Name</label>
              <input {...register('lastName')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" disabled />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input {...register('email')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" disabled />
          </div>
          <div>
            <label className="block text-sm font-medium">Headline</label>
            <input {...register('headline')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Current Education</label>
            <input {...register('currentEducation')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">University</label>
            <input {...register('university')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Graduation Year</label>
            <input {...register('graduationYear')} type="number" className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Experience Level</label>
            <input {...register('experienceLevel')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Current Company</label>
            <input {...register('currentCompany')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Years of Experience</label>
            <input {...register('yearsOfExperience')} type="number" className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Expected Salary</label>
            <input {...register('expectedSalary')} type="number" className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Preferred Location</label>
            <input {...register('preferredLocation')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">LinkedIn URL</label>
            <input {...register('linkedinUrl')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">GitHub URL</label>
            <input {...register('githubUrl')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Portfolio URL</label>
            <input {...register('portfolioUrl')} className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label className="block text-sm font-medium">Bio</label>
            <textarea {...register('bio')} rows="4" className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <Button type="submit" loading={saving}>Save Changes</Button>
        </form>
      </Card>
    </div>
  );
}