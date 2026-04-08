import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  MessageSquare, 
  BarChart3, 
  Users, 
  Settings, 
  Bell, 
  LogOut,
  X,
  Sparkles,
  ChevronRight,
  Home,
  UserCircle,
  Award,
  Building2
} from 'lucide-react';

const candidateLinks = [
  { to: '/candidate', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/candidate/resumes', icon: FileText, label: 'Resume' },
  { to: '/candidate/jobs', icon: Briefcase, label: 'Job Matching' },
  { to: '/candidate/interviews', icon: MessageSquare, label: 'Mock Interviews' },
  { to: '/candidate/applications', icon: BarChart3, label: 'Applications' },
  { to: '/candidate/recommended', icon: Sparkles, label: 'Recommended Jobs' },
  { to: '/candidate/notifications', icon: Bell, label: 'Notifications' },
  { to: '/candidate/settings', icon: Settings, label: 'Settings' },
];

const recruiterLinks = [
  { to: '/recruiter', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/recruiter/jobs', icon: Briefcase, label: 'Jobs' },
  { to: '/recruiter/candidates', icon: Users, label: 'Candidates' },
  { to: '/recruiter/interviews', icon: MessageSquare, label: 'Interviews' },
  { to: '/recruiter/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/recruiter/notifications', icon: Bell, label: 'Notifications' },
  { to: '/recruiter/settings', icon: Settings, label: 'Settings' },
];

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ isOpen, onClose, user }) {
  const navigate = useNavigate();
  let links = [];
  if (user?.role === 'CANDIDATE') links = candidateLinks;
  else if (user?.role === 'RECRUITER') links = recruiterLinks;
  else if (user?.role === 'ADMIN') links = adminLinks;

  const handleLogout = () => {
    // handled by parent
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-neutral-900/50 backdrop-blur-sm md:hidden" onClick={onClose} />
      )}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-700 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:relative md:flex md:flex-col
      `}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-200 dark:border-neutral-700">
          <span className="text-xl font-display font-bold text-primary-500 dark:text-primary-400">HireIQ</span>
          <button onClick={onClose} className="md:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`
              }
              onClick={onClose}
            >
              <link.icon size={18} />
              <span>{link.label}</span>
              {({ isActive }) => isActive && <ChevronRight size={14} className="ml-auto" />}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-neutral-200 dark:border-neutral-700 p-4">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800">
            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-300 font-medium text-sm">
              {user?.firstName?.[0] || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => { /* logout logic in parent */ }}
            className="w-full mt-3 flex items-center gap-2 px-3 py-2 text-sm text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}