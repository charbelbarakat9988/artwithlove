'use client';

import { useState, useEffect, useCallback } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

const STATUS_COLORS: Record<OrderStatus, string> = {
  PENDING:    'bg-yellow-100 text-yellow-700',
  CONFIRMED:  'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED:    'bg-indigo-100 text-indigo-700',
  DELIVERED:  'bg-green-100 text-green-700',
  CANCELLED:  'bg-red-100 text-red-700',
};

const ALL_STATUSES: OrderStatus[] = ['PENDING','CONFIRMED','PROCESSING','SHIPPED','DELIVERED','CANCELLED'];

export default function AdminOrdersPage() {
  const [orders, setOrders]   = useState<Order[]>([]);
  const [filter, setFilter]   = useState<OrderStatus | 'ALL'>('ALL');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const q = filter !== 'ALL' ? `?status=${filter}` : '';
    const res = await fetch(`/api/orders${q}`);
    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id: string, status: OrderStatus) => {
    setUpdating(id);
    await fetch(`/api/orders/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
    setUpdating(null);
    load();
  };

  return (
    <div className="p-8">
      <AdminHeader title="Orders" subtitle="Manage customer orders" />

      {/* Status tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['ALL', ...ALL_STATUSES] as const).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={cn('px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors',
              filter === s ? 'bg-brand-dark text-brand-cream' : 'bg-white border border-gray-200 text-brand-muted hover:border-brand-rose hover:text-brand-rose')}>
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Order #','Customer','Date','Items','Total','Status','Update'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-brand-muted">Loading...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-brand-muted">No orders found.</td></tr>
            ) : orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50/50">
                <td className="px-5 py-4 font-mono text-xs text-brand-rose font-semibold">{order.orderNumber}</td>
                <td className="px-5 py-4">
                  <p className="font-medium text-brand-dark">{order.customerName}</p>
                  <p className="text-xs text-brand-muted">{order.customerEmail}</p>
                </td>
                <td className="px-5 py-4 text-brand-muted text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-4 text-brand-muted">{order.items?.length ?? 0} items</td>
                <td className="px-5 py-4 font-semibold text-brand-dark">{formatPrice(order.total)}</td>
                <td className="px-5 py-4">
                  <span className={cn('px-2 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider', STATUS_COLORS[order.status])}>
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <select disabled={updating === order.id}
                    defaultValue={order.status}
                    onChange={e => updateStatus(order.id, e.target.value as OrderStatus)}
                    className="text-xs border border-gray-200 rounded px-2 py-1 text-brand-dark focus:outline-none focus:border-brand-rose">
                    {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
