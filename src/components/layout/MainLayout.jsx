import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      {/* Main content area — offset by sidebar width. Using group selector for collapse-aware offset would require context, so we use a safe default with CSS */}
      <div className="ml-[250px] transition-all duration-300" id="main-content">
        <TopNavbar />
        <main className="p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
