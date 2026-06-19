export const Navbar = () => {
  return (
    <header className="mb-8 flex justify-between items-center" data-testid="navbar">
      <h2 className="text-2xl font-semibold text-white">Overview</h2>
      <div className="h-10 w-10 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white" data-testid="user-avatar">
        US
      </div>
    </header>
  );
};
