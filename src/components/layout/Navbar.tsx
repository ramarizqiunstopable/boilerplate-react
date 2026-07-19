export const Navbar = () => {
  return (
    <header className="mb-4 flex justify-end items-center gap-6" data-testid="navbar">
      <button className="text-gray-400 hover:text-gray-600 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </button>
      <button className="text-xl">
        🇬🇧
      </button>
      <button className="text-gray-400 hover:text-gray-600 transition-colors relative">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        <span className="absolute 0 right-0 top-0 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
      </button>
      <div className="h-8 w-8 rounded-full bg-[url('https://i.pravatar.cc/150?img=32')] bg-cover border border-gray-200 cursor-pointer hover:shadow-md transition-shadow" data-testid="user-avatar">
      </div>
    </header>
  );
};
