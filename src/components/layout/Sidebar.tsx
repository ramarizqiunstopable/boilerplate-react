export const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-white/10 bg-white/5 backdrop-blur-xl p-6 hidden md:block" data-testid="sidebar">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent mb-8">Analytics</h1>
      <nav className="space-y-2">
        <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 text-white font-medium border border-white/5">
          Dashboard
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors">
          Users
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors">
          Settings
        </a>
      </nav>
    </aside>
  );
};
