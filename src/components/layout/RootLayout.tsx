import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const RootLayout = () => {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar (Fixed) */}
      <Sidebar />
      
      {/* Main Content Area (Scrollable) */}
      <main className="flex-1 overflow-y-auto p-8 h-full">
        <div className="max-w-7xl mx-auto">
          <Navbar />
          <Outlet />
        </div>
      </main>
    </div>
  );
};
