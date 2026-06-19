import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { DataTable } from '@/components/shared/DataTable';
import { GenericForm } from '@/components/shared/GenericForm';
import { z } from 'zod';
import type { ColumnDef } from '@tanstack/react-table';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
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
        <div className={`capitalize inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          status === 'success' ? 'bg-emerald-500/20 text-emerald-300' :
          status === 'pending' ? 'bg-amber-500/20 text-amber-300' :
          'bg-white/10 text-white/70'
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
  { id: 'TRX-1032', amount: 45.00, status: 'failed', email: 'jane@example.com' },
];

const userSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 chars"),
  email: z.string().email("Invalid email"),
});

export const DashboardPage = () => {
  return (
    <div className="space-y-8 pb-10">
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: "Total Revenue", value: "$45,231.89", trend: "+20.1%" },
          { title: "Active Users", value: "2,350", trend: "+15.2%" },
          { title: "New Signups", value: "1,203", trend: "-4.5%" }
        ].map((stat, i) => (
          <Card key={i} className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white/60">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <p className={`text-xs mt-1 ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.trend} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-4 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white' }}
                  itemStyle={{ color: 'white' }}
                />
                <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white">Quick Invite</CardTitle>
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

      <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
        <CardHeader>
          <CardTitle className="text-white">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={transactions} />
        </CardContent>
      </Card>
    </div>
  );
};
