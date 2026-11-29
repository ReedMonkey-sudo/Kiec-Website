import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCog,
  Settings,
  Layers3,
  FileText,
  Bell,
  LogOut,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useUiStore } from '../stores/uiStore';
import { authService } from '../services/auth.service';

const baseItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/applications', label: 'Applications', icon: FileText },
];

export default function DashboardLayout() {
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);
  const { sidebarOpen, setSidebarOpen } = useUiStore();
  const navigate = useNavigate();

  const items = [...baseItems];
  if (user?.role === 'ADMIN') {
    items.push(
      { to: '/fields', label: 'Field Builder', icon: Layers3 },
      { to: '/staff', label: 'Staff', icon: UserCog },
      { to: '/settings', label: 'Settings', icon: Settings },
    );
  }

  const logout = async () => {
    const refreshToken = sessionStorage.getItem('kiec_refresh_token');
    try {
      if (refreshToken) await authService.logout(refreshToken);
    } finally {
      clearSession();
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-[#111827] text-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <button className="flex items-center gap-2 font-semibold" onClick={() => navigate('/dashboard')}>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600">
              <GraduationCap size={20} />
            </span>
            KIEC
          </button>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <div className="mb-2 px-3 py-2 text-xs text-slate-400">
            {user?.email}
          </div>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/8 hover:text-white">
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>
      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-8">
          <button className="rounded-md p-2 text-slate-600 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={21} />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <button className="rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications">
              <Bell size={20} />
            </button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              {user?.email?.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
