import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const RootLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Main Container */}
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
