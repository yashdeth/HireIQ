import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, ArrowRight, Send, CheckCircle, Clock, Sparkles, MessageSquare } from 'lucide-react';
import api from '../../api/axios';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function InterviewSession() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchInterview();
  }, [id]);

  const fetchInterview = async () => {
    try {
      const res = await api.get(`/v1/candidate/interviews/${id}`);
      setInterview(res.data.data);
      const initialAnswers = {};
      res.data.data.questions?.forEach(q => {
        if (q.answer) initialAnswers[q.id] = q.answer.answerText;
      });
      setAnswers(initialAnswers);
    } catch (error) {
      toast.error('Failed to load interview');
      navigate('/candidate/interviews');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!interview) return <div>Interview not found</div>;

  const questions = interview.questions || [];
  const currentQ = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const allAnswered = questions.every(q => q.answer);
  const isCompleted = interview.completedAt !== null;

  const handleAnswerChange = (qId, text) => {
    setAnswers(prev => ({ ...prev, [qId]: text }));
  };

  const handleSubmitAnswer = async (qId) => {
    const answerText = answers[qId];
    if (!answerText || answerText.trim() === '') {
      toast.error('Please write your answer before submitting');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/v1/candidate/interviews/answer', {
        questionId: qId,
        answerText: answerText.trim(),
      });
      toast.success('Answer submitted');
      await fetchInterview();
    } catch (error) {
      toast.error('Failed to submit answer');
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = async () => {
    try {
      await api.post(`/v1/candidate/interviews/${id}/complete`);
      toast.success('Interview completed');
      await fetchInterview();
    } catch (error) {
      toast.error('Failed to complete interview');
    }
  };

  if (isCompleted) {
    return (
      <div>
        <h2 className="text-2xl font-display font-bold mb-4">Interview Report</h2>
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-2xl font-bold text-success">
              {interview.totalScore || 0}%
            </div>
            <div>
              <h3 className="text-xl font-semibold">Completed</h3>
              <p className="text-neutral-500 dark:text-neutral-400">{interview.overallFeedback}</p>
            </div>
          </div>
          <Button onClick={() => navigate('/candidate/interviews')}>Back to Interviews</Button>
        </Card>
        {questions.map((q, idx) => (
          <Card key={q.id} className="mt-4 p-4">
            <h4 className="font-semibold">Q{idx+1}: {q.questionText}</h4>
            {q.answer && (
              <div className="mt-2 space-y-2 text-sm">
                <p><strong>Your Answer:</strong> {q.answer.answerText}</p>
                {q.answer.evaluation && (
                  <>
                    <div className="flex gap-4 flex-wrap">
                      <span className="badge badge-success">Correctness: {q.answer.evaluation.correctnessScore}%</span>
                      <span className="badge badge-info">Communication: {q.answer.evaluation.communicationScore}%</span>
                      <span className="badge badge-warning">Technical: {q.answer.evaluation.technicalScore}%</span>
                    </div>
                    <p><strong>Suggestion:</strong> {q.answer.evaluation.suggestion}</p>
                  </>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    );
  }

  // Active interview
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-display font-bold">{interview.interviewTitle}</h2>
        <span className="text-sm text-neutral-500">Question {currentQuestionIndex+1} of {totalQuestions}</span>
      </div>
      <Card className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
              <Sparkles size={16} className="text-primary-500" />
              <span>AI Interviewer</span>
              <span>•</span>
              <span>Difficulty: {currentQ.difficulty}</span>
            </div>
            <h3 className="text-xl font-semibold">{currentQ.questionText}</h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <Clock size={16} />
            <span>Timer</span>
          </div>
        </div>
        <div className="mt-4">
          <label className="label" htmlFor="answer">Your Answer</label>
          <textarea
            id="answer"
            value={answers[currentQ.id] || ''}
            onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
            rows="6"
            className="input"
            placeholder="Write your answer here..."
            disabled={!!currentQ.answer}
          />
          {!currentQ.answer ? (
            <Button onClick={() => handleSubmitAnswer(currentQ.id)} className="mt-2" loading={submitting}>
              <Send size={16} className="mr-2" /> Submit Answer
            </Button>
          ) : (
            <p className="text-success mt-2 flex items-center gap-1"><CheckCircle size={16} /> Answer submitted</p>
          )}
        </div>
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            disabled={currentQuestionIndex === 0}
            onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
          >
            <ArrowLeft size={16} className="mr-2" /> Previous
          </Button>
          <div className="flex gap-2">
            {currentQuestionIndex < totalQuestions - 1 && (
              <Button
                variant="outline"
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              >
                Next <ArrowRight size={16} className="ml-2" />
              </Button>
            )}
            {allAnswered && (
              <Button onClick={handleComplete}>
                Complete Interview
              </Button>
            )}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1">
          {questions.map((q, i) => (
            <span
              key={q.id}
              className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
                q.answer ? 'bg-success text-white' : 'bg-neutral-200 dark:bg-neutral-700'
              } ${i === currentQuestionIndex ? 'ring-2 ring-primary-500' : ''}`}
            >
              {i+1}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}