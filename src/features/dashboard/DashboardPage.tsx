import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';
import { DataTable } from '@/components/shared/DataTable';
import { GenericForm } from '@/components/shared/GenericForm';
import { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';

const data = [
  { name: 'Jan', TeamA: 40, TeamB: 50 },
  { name: 'Feb', TeamA: 30, TeamB: 68 },
  { name: 'Mar', TeamA: 20, TeamB: 30 },
  { name: 'Apr', TeamA: 35, TeamB: 65 },
  { name: 'May', TeamA: 65, TeamB: 38 },
  { name: 'Jun', TeamA: 66, TeamB: 45 },
  { name: 'Jul', TeamA: 35, TeamB: 22 },
  { name: 'Aug', TeamA: 22, TeamB: 68 },
  { name: 'Sep', TeamA: 53, TeamB: 20 },
];

type Transaction = {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
};

const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: 'id',
    header: 'Transaction ID',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);
      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <div className={`capitalize inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${
          status === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
          status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
          'bg-secondary text-secondary-foreground border-border'
        }`}>
          {status}
        </div>
      );
    },
  },
];

const transactions: Transaction[] = [
  { id: 'TRX-1029', amount: 350.00, status: 'success', email: 'john@example.com' },
  { id: 'TRX-1030', amount: 125.50, status: 'pending', email: 'sarah@example.com' },
  { id: 'TRX-1031', amount: 999.99, status: 'success', email: 'mike@example.com' },
];

const userSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 chars"),
  email: z.string().email("Invalid email"),
});

export const DashboardPage = () => {
  return (
    <div className="space-y-6 pb-10 max-w-7xl mx-auto">
      
      <div className="flex items-center gap-2 mb-2">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Hi, Welcome back</h1>
        <span className="text-2xl">👋</span>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {[
          { title: "Weekly sales", value: "714k", trend: "+2.6%", bg: "bg-[#e8f1ff]", text: "text-blue-900", iconBg: "bg-blue-500", chart: "#3b82f6" },
          { title: "New users", value: "1.35m", trend: "-0.1%", bg: "bg-[#f3e8ff]", text: "text-purple-900", iconBg: "bg-purple-500", chart: "#a855f7" },
          { title: "Purchase orders", value: "1.72m", trend: "+2.8%", bg: "bg-[#fef3c7]", text: "text-amber-900", iconBg: "bg-amber-500", chart: "#d97706" },
          { title: "Messages", value: "234", trend: "+3.6%", bg: "bg-[#ffede6]", text: "text-orange-900", iconBg: "bg-orange-500", chart: "#ea580c" }
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} rounded-3xl p-5 shadow-sm border-0 relative overflow-hidden`}>
             <div className="absolute top-0 right-0 p-4">
                <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-gray-900' : 'text-gray-900'}`}>
                  {stat.trend.startsWith('+') ? '↗' : '↘'} {stat.trend}
                </span>
             </div>
             <div className={`w-10 h-10 rounded-full ${stat.iconBg} mb-3 flex items-center justify-center text-white opacity-90`}>
                <div className="w-5 h-5 bg-white/30 rounded-full"></div>
             </div>
             <p className="text-sm font-semibold text-gray-600 mb-1">{stat.title}</p>
             <h3 className={`text-2xl font-bold ${stat.text}`}>{stat.value}</h3>
             <div className="absolute bottom-4 right-4 w-16 h-8">
               <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                 <path d={i % 2 === 0 ? "M0,15 Q20,30 40,10 T80,20 T100,5" : "M0,5 Q20,25 40,15 T80,25 T100,10"} fill="none" stroke={stat.chart} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
             </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-3 bg-white border-none shadow-sm rounded-3xl p-2">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900">Current visits</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center relative">
            <div className="w-48 h-48 rounded-full border-[20px] border-blue-500 relative">
               <div className="absolute inset-0 border-[20px] border-amber-400 rounded-full" style={{ clipPath: 'polygon(0 50%, 50% 100%, 0 100%)' }}></div>
               <div className="absolute inset-0 border-[20px] border-purple-600 rounded-full" style={{ clipPath: 'polygon(0 0, 50% 50%, 0 50%)' }}></div>
               <div className="absolute inset-0 border-[20px] border-orange-500 rounded-full" style={{ clipPath: 'polygon(30% 0, 50% 50%, 0 0)' }}></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-4 text-xs font-medium text-gray-500">
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> America</div>
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400"></span> Asia</div>
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-600"></span> Europe</div>
               <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Africa</div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-4 bg-white border-none shadow-sm rounded-3xl p-2">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg font-bold text-gray-900">Website visits</CardTitle>
                <p className="text-sm text-gray-400 mt-1">(+43%) than last year</p>
              </div>
              <div className="flex gap-4 text-xs font-medium text-gray-500">
                 <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#1e3a8a]"></span> Team A</div>
                 <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#93c5fd]"></span> Team B</div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 0, bottom: 0, left: -20 }} barGap={2} barSize={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8', fontSize: 11}} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8', fontSize: 11}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="TeamA" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="TeamB" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-4 bg-white border-none shadow-sm rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={transactions} />
          </CardContent>
        </Card>

        <Card className="md:col-span-3 bg-white border-none shadow-sm rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900">Quick Invite</CardTitle>
          </CardHeader>
          <CardContent>
            <GenericForm 
              schema={userSchema}
              defaultValues={{ username: '', email: '' }}
              onSubmit={(v) => alert(JSON.stringify(v))}
              submitText="Send Invite"
              fields={[
                { name: 'username', label: 'Username', placeholder: 'Enter username' },
                { name: 'email', label: 'Email Address', placeholder: 'name@example.com', type: 'email' }
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
