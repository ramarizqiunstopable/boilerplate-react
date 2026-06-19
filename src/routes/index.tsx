import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { LoginPage } from '@/features/auth';
import { RootLayout } from '@/components/layout/RootLayout';
import { DashboardPage } from '@/features/dashboard/DashboardPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <div>Oops! Something went wrong.</div>,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      }
    ]
  },
  {
    path: '/login',
    element: <LoginPage />,
  }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
