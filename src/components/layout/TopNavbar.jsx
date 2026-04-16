import { Bell, Search, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SIDEBAR_ITEMS } from '../../utils/constants';

export default function TopNavbar() {
  const location = useLocation();
  const current = SIDEBAR_ITEMS.find((item) =>
    item.path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(item.path)
  );
  const pageTitle = current?.label || 'Dashboard';

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Page Title */}
      <div>
        <h1 className="text-lg font-semibold text-gray-900">{pageTitle}</h1>
        <p className="text-xs text-gray-400 -mt-0.5">
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Search toggle */}
        <button className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer">
          <Search size={18} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
            <User size={16} className="text-primary-600" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-700">Dr. Admin</p>
            <p className="text-xs text-gray-400 -mt-0.5">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
