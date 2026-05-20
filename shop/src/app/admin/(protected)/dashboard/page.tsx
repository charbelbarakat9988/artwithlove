import prisma from '@/lib/prisma';
import AdminHeader from '@/components/admin/AdminHeader';

export const dynamic = 'force-dynamic';
import {
  Package,
  ShoppingBag,
  Clock,
  Paintbrush,
  Mail,
} from 'lucide-react';

async function getStats() {
  const [
    totalProducts,
    totalOrders,
    pendingOrders,
    pendingCustomOrders,
    subscribers,
    recentOrders,
    recentCustomOrders,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.customOrder.count({ where: { status: 'PENDING' } }),
    prisma.newsletterSubscriber.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    }),
    prisma.customOrder.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return {
    totalProducts,
    totalOrders,
    pendingOrders,
    pendingCustomOrders,
    subscribers,
    recentOrders,
    recentCustomOrders,
  };
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-600',
  REVIEWING: 'bg-sky-100 text-sky-700',
  QUOTED: 'bg-violet-100 text-violet-700',
  ACCEPTED: 'bg-teal-100 text-teal-700',
  IN_PROGRESS: 'bg-orange-100 text-orange-700',
  COMPLETED: 'bg-green-100 text-green-700',
  DECLINED: 'bg-red-100 text-red-600',
};

export default async function DashboardPage() {
  const stats = await getStats();

  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'text-brand-rose',
      bg: 'bg-brand-pale',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Custom Requests',
      value: stats.pendingCustomOrders,
      icon: Paintbrush,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'Subscribers',
      value: stats.subscribers,
      icon: Mail,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ];

  return (
    <div>
      <AdminHeader title="Dashboard" subtitle="Welcome back — here's what's happening" />

      <div className="p-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white rounded-xl border border-gray-100 p-5 shadow-soft"
              >
                <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
                  <Icon size={20} className={card.color} />
                </div>
                <p className="text-2xl font-bold text-brand-dark">{card.value}</p>
                <p className="text-xs text-brand-muted mt-0.5">{card.label}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-soft overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-brand-dark">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Order #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-brand-muted">No orders yet.</td>
                  </tr>
                ) : (
                  stats.recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-mono text-xs text-brand-dark">{order.orderNumber}</td>
                      <td className="px-4 py-3 text-brand-dark">{order.customerName}</td>
                      <td className="px-4 py-3 text-brand-muted">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3 text-brand-dark">${order.total.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Custom Orders */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-soft overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-brand-dark">Recent Custom Order Requests</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Item</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.recentCustomOrders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-brand-muted">No custom orders yet.</td>
                  </tr>
                ) : (
                  stats.recentCustomOrders.map((co) => (
                    <tr key={co.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 text-brand-dark">{co.name}</td>
                      <td className="px-4 py-3 text-brand-muted">{co.item}</td>
                      <td className="px-4 py-3 text-brand-muted">
                        {new Date(co.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[co.status] || 'bg-gray-100 text-gray-600'}`}>
                          {co.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
