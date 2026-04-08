import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Sparkles, Clock, Award, ChevronRight } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

export default function InterviewSetup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      difficulty: 'MEDIUM',
      questionCount: 5,
      interviewType: 'GENERAL',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/v1/candidate/interviews/generate', {
        difficulty: data.difficulty,
        questionCount: data.questionCount,
        interviewType: data.interviewType,
        jobId: data.jobId || null,
      });
      toast.success('Interview generated');
      navigate(`/candidate/interview/${res.data.data.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-2xl font-display font-bold">Mock Interview Setup</h2>
        <Sparkles className="text-primary-500" size={20} />
      </div>
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card className="p-5 text-center">
          <Clock className="mx-auto text-primary-500" size={28} />
          <h4 className="mt-2 font-medium">Duration</h4>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">~20-30 minutes</p>
        </Card>
        <Card className="p-5 text-center">
          <Award className="mx-auto text-primary-500" size={28} />
          <h4 className="mt-2 font-medium">Difficulty</h4>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Choose your level</p>
        </Card>
        <Card className="p-5 text-center">
          <Sparkles className="mx-auto text-primary-500" size={28} />
          <h4 className="mt-2 font-medium">AI-Powered</h4>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Real-time feedback</p>
        </Card>
      </div>

      <Card className="p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label" htmlFor="jobId">Job Role (optional)</label>
            <Input id="jobId" placeholder="e.g., Software Engineer" {...register('jobId')} />
            <p className="helper-text">Providing a job role helps tailor questions.</p>
          </div>
          <div>
            <label className="label" htmlFor="difficulty">Difficulty</label>
            <select id="difficulty" className="input" {...register('difficulty')}>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="questionCount">Number of Questions</label>
            <select id="questionCount" className="input" {...register('questionCount')}>
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={7}>7</option>
              <option value={10}>10</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="interviewType">Interview Type</label>
            <select id="interviewType" className="input" {...register('interviewType')}>
              <option value="GENERAL">General</option>
              <option value="TECHNICAL">Technical</option>
              <option value="BEHAVIORAL">Behavioral</option>
              <option value="MIXED">Mixed</option>
            </select>
          </div>
          <Button type="submit" className="w-full" loading={loading}>
            Start Interview <ChevronRight size={18} />
          </Button>
        </form>
      </Card>
    </div>
  );
}