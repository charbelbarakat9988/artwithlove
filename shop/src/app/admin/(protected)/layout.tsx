import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminProviders from '@/components/admin/AdminProviders';

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  if (!session || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
    redirect('/admin/login');
  }

  return (
    <AdminProviders>
      <div className="flex h-screen bg-gray-50">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto ml-64">
          {children}
        </main>
      </div>
    </AdminProviders>
  );
}
