export const LoginPage = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Login</h2>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Email</label>
            <input 
              type="email" 
              className="rounded-md border bg-background px-3 py-2 text-sm" 
              placeholder="admin@example.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Password</label>
            <input 
              type="password" 
              className="rounded-md border bg-background px-3 py-2 text-sm" 
              placeholder="••••••••"
            />
          </div>
          <button className="mt-4 rounded-md bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};
