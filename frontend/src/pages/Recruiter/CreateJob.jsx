import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createJob } from '../../redux/slices/jobSlice';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function CreateJob() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      employmentType: 'FULL_TIME',
      openings: 1,
      currency: 'USD',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await dispatch(createJob(data)).unwrap();
      toast.success('Job posted successfully');
      navigate('/recruiter/jobs');
    } catch (error) {
      toast.error(error || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}><ArrowLeft size={16} className="mr-1" /> Back</Button>
        <h2 className="text-2xl font-display font-bold">Post a New Job</h2>
      </div>
      <Card className="p-6 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label" htmlFor="title">Job Title *</label>
            <Input id="title" {...register('title', { required: 'Title is required' })} error={errors.title?.message} />
          </div>
          <div>
            <label className="label" htmlFor="description">Description *</label>
            <textarea id="description" rows="6" className="input" {...register('description', { required: 'Description is required' })} />
            {errors.description && <p className="error-text">{errors.description.message}</p>}
          </div>
          <div>
            <label className="label" htmlFor="location">Location</label>
            <Input id="location" {...register('location')} placeholder="e.g., Remote, New York" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="employmentType">Employment Type *</label>
              <select id="employmentType" className="input" {...register('employmentType', { required: 'Required' })}>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="experienceRequired">Experience Required</label>
              <Input id="experienceRequired" {...register('experienceRequired')} placeholder="e.g., 3+ years" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label" htmlFor="salaryMin">Min Salary</label>
              <Input id="salaryMin" type="number" {...register('salaryMin')} />
            </div>
            <div>
              <label className="label" htmlFor="salaryMax">Max Salary</label>
              <Input id="salaryMax" type="number" {...register('salaryMax')} />
            </div>
            <div>
              <label className="label" htmlFor="currency">Currency</label>
              <select id="currency" className="input" {...register('currency')}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="INR">INR</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="applicationDeadline">Application Deadline</label>
            <Input id="applicationDeadline" type="date" {...register('applicationDeadline')} />
          </div>
          <div>
            <label className="label" htmlFor="openings">Number of Openings</label>
            <Input id="openings" type="number" {...register('openings')} />
          </div>
          <div>
            <label className="label" htmlFor="requiredSkills">Required Skills (comma separated)</label>
            <Input id="requiredSkills" {...register('requiredSkills')} placeholder="Java, Spring Boot, SQL" />
          </div>
          <Button type="submit" className="w-full" loading={loading}>
            <Sparkles size={16} className="mr-1" /> Post Job
          </Button>
        </form>
      </Card>
    </div>
  );
}