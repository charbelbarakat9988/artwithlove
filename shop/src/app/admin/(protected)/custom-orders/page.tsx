'use client';

import { useState, useEffect, useCallback } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import { cn } from '@/lib/utils';
import type { CustomOrder, CustomOrderStatus } from '@/types';

const STATUS_COLORS: Record<CustomOrderStatus, string> = {
  PENDING:    'bg-yellow-100 text-yellow-700',
  REVIEWING:  'bg-blue-100 text-blue-700',
  QUOTED:     'bg-purple-100 text-purple-700',
  ACCEPTED:   'bg-teal-100 text-teal-700',
  IN_PROGRESS:'bg-indigo-100 text-indigo-700',
  COMPLETED:  'bg-green-100 text-green-700',
  DECLINED:   'bg-red-100 text-red-700',
};

const ALL: CustomOrderStatus[] = ['PENDING','REVIEWING','QUOTED','ACCEPTED','IN_PROGRESS','COMPLETED','DECLINED'];

export default function AdminCustomOrdersPage() {
  const [orders, setOrders]   = useState<CustomOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<CustomOrder | null>(null);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<CustomOrderStatus>('PENDING');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/custom-orders');
    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const openDetail = (order: CustomOrder) => {
    setSelected(order);
    setNotes(order.adminNotes ?? '');
    setStatus(order.status);
  };

  const saveUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    await fetch(`/api/custom-orders/${selected.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, adminNotes: notes }),
    });
    setSaving(false);
    setSelected(null);
    load();
  };

  return (
    <div className="p-8">
      <AdminHeader title="Custom Orders" subtitle="Manage custom painting requests" />

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-start justify-center z-50 p-4 pt-16 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h2 className="font-semibold text-brand-dark mb-4">Custom Order from {selected.name}</h2>
            <div className="space-y-3 text-sm mb-5">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-brand-muted text-xs uppercase tracking-wide">Email</span><p className="text-brand-dark">{selected.email}</p></div>
                <div><span className="text-brand-muted text-xs uppercase tracking-wide">Phone</span><p className="text-brand-dark">{selected.phone || '—'}</p></div>
                <div><span className="text-brand-muted text-xs uppercase tracking-wide">Item</span><p className="text-brand-dark">{selected.item}</p></div>
                <div><span className="text-brand-muted text-xs uppercase tracking-wide">Budget</span><p className="text-brand-dark">{selected.budget || '—'}</p></div>
                <div><span className="text-brand-muted text-xs uppercase tracking-wide">Deadline</span><p className="text-brand-dark">{selected.deadline || '—'}</p></div>
              </div>
              <div><span className="text-brand-muted text-xs uppercase tracking-wide">Description</span>
                <p className="text-brand-dark mt-1 leading-relaxed">{selected.description}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs uppercase tracking-wide text-brand-muted block mb-1">Status</label>
                <select value={status} onChange={e => setStatus(e.target.value as CustomOrderStatus)}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-brand-dark focus:outline-none focus:border-brand-rose">
                  {ALL.map(s => <option key={s} value={s}>{s.replace('_',' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-brand-muted block mb-1">Admin Notes</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-brand-dark focus:outline-none focus:border-brand-rose resize-none"
                  placeholder="Internal notes for this order..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={saveUpdate} disabled={saving}
                className="flex-1 bg-brand-dark text-brand-cream text-xs uppercase tracking-widest py-2.5 rounded-sm hover:bg-brand-rose transition-colors disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button onClick={() => setSelected(null)}
                className="px-5 border border-gray-200 text-brand-muted text-xs uppercase tracking-widest rounded-sm hover:border-brand-rose hover:text-brand-rose transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Customer','Item','Date','Budget','Status','Action'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-brand-muted">Loading...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-brand-muted">No custom orders yet.</td></tr>
            ) : orders.map(o => (
              <tr key={o.id} className="hover:bg-gray-50/50 cursor-pointer" onClick={() => openDetail(o)}>
                <td className="px-5 py-4">
                  <p className="font-medium text-brand-dark">{o.name}</p>
                  <p className="text-xs text-brand-muted">{o.email}</p>
                </td>
                <td className="px-5 py-4 text-brand-dark">{o.item}</td>
                <td className="px-5 py-4 text-brand-muted text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-4 text-brand-muted">{o.budget || '—'}</td>
                <td className="px-5 py-4">
                  <span className={cn('px-2 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider', STATUS_COLORS[o.status])}>
                    {o.status.replace('_',' ')}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className="text-brand-rose text-xs hover:underline">View</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
