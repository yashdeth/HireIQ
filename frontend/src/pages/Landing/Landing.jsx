import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, FileText, Briefcase, MessageSquare, BarChart3, Users, CheckCircle, Zap, Shield } from 'lucide-react';
// import { scrollToSection } from '../utils/scroll';

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-2xl font-display font-bold text-primary-500 dark:text-primary-400">HireIQ</span>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <button onClick={() => scrollToSection('features')} className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Features</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">How It Works</button>
              <Link to="/candidate" className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">For Candidates</Link>
              <Link to="/recruiter" className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">For Recruiters</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400">Log In</Link>
              <Link to="/register" className="btn-primary px-4 py-2 rounded-lg text-sm font-medium">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight tracking-tight">
              Hire Smarter. Prepare Better. Get Hired.
            </h1>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-lg">
              HireIQ uses AI to analyze resumes, match candidates to jobs, conduct mock interviews, and provide actionable performance insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2">
                Get Started Free <ArrowRight size={18} />
              </Link>
              <button onClick={() => scrollToSection('how-it-works')} className="btn-outline px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2">
                See How It Works
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1"><CheckCircle size={16} className="text-success" /> 12k+ interviews completed</span>
              <span className="flex items-center gap-1"><Users size={16} className="text-primary-500" /> 4.8k+ candidates hired</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="relative">
              <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-elevated overflow-hidden">
                <img src="/dashboard-mockup.png" alt="HireIQ Dashboard" className="w-full" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary-500/10 dark:bg-primary-500/20 rounded-full p-4 backdrop-blur-sm border border-primary-500/20">
                <Sparkles className="text-primary-500" size={24} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white dark:bg-neutral-800 border-y border-neutral-200 dark:border-neutral-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Everything you need to succeed</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: 'AI Resume Analysis', desc: 'Get instant feedback on your resume, ATS score, and skill gaps.' },
              { icon: Briefcase, title: 'Job Matching', desc: 'Find roles that fit your skills and experience perfectly.' },
              { icon: MessageSquare, title: 'Mock Interviews', desc: 'Practice with AI-generated questions tailored to your target role.' },
              { icon: BarChart3, title: 'Performance Analytics', desc: 'Track your progress with detailed score breakdowns.' },
              { icon: Users, title: 'Candidate Screening', desc: 'Recruiters can shortlist and compare candidates efficiently.' },
              { icon: Zap, title: 'Application Tracking', desc: 'Manage your job applications all in one place.' },
            ].map((feature, i) => (
              <div key={i} className="card p-6 hover:shadow-elevated transition-shadow duration-200">
                <feature.icon className="text-primary-500" size={28} />
                <h3 className="mt-3 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center mb-12">How HireIQ Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Upload Resume', desc: 'Share your resume in PDF or DOCX.' },
              { step: '2', title: 'Choose a Job', desc: 'Browse job descriptions or paste a URL.' },
              { step: '3', title: 'AI Analysis', desc: 'Get instant AI-powered feedback.' },
              { step: '4', title: 'Take Action', desc: 'Apply, practice, or improve your resume.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center text-xl font-bold">{item.step}</div>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{item.desc}</p>
                {i < 3 && <div className="hidden md:block w-12 h-0.5 bg-neutral-300 dark:bg-neutral-600 mx-auto mt-6" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-50 dark:bg-primary-900/10 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-display font-bold">Turn your next application into a better opportunity.</h2>
          <Link to="/register" className="mt-6 inline-block btn-primary px-8 py-3 rounded-lg font-medium">Start Using HireIQ</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-lg font-display font-bold text-primary-500 dark:text-primary-400">HireIQ</span>
            <div className="flex flex-wrap gap-6 text-sm text-neutral-600 dark:text-neutral-400">
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/contact">Contact</Link>
              <span>© HireIQ 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}