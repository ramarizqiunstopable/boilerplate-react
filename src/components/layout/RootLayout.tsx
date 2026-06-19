import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const RootLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Animated gradient background */}
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-600/30 blur-[120px] animate-pulse" />
      <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-pink-600/20 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main Glass Container */}
      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Navbar />
          <Outlet />
        </main>
      </div>
    </div>
  );
};
