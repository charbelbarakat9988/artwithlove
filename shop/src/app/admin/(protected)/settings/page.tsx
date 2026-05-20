'use client';

import { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import type { HomepageSettings, Testimonial } from '@/types';

const DEFAULT_SETTINGS: HomepageSettings = {
  id: 'main',
  announcementText: 'Free shipping on orders above $50 · Custom orders welcome · Handcrafted in Lebanon',
  heroTitle: 'Paintings that tell your story',
  heroSubtitle: 'Every piece is painted by hand with intention, care, and love.',
  heroCtaPrimary: 'Shop Collection',
  heroCtaSecondary: 'Request Custom Order',
  aboutTitle: 'Where passion meets craft',
  aboutBody: 'Art with Love was born from a deep love of painting and a desire to bring handcrafted beauty into everyday life.',
  customOrderTitle: 'Something made just for you',
  customOrderBody: 'From birthday gifts to wedding favors, every custom piece is painted by hand with your vision in mind.',
};

export default function AdminSettingsPage() {
  const [tab, setTab] = useState<'homepage' | 'testimonials'>('homepage');
  const [settings, setSettings] = useState<HomepageSettings>(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [tForm, setTForm] = useState<Partial<Testimonial> | null>(null);
  const [tSaving, setTSaving] = useState(false);

  useEffect(() => {
    fetch('/api/homepage').then(r => r.json()).then(d => { if (d?.id) setSettings(d); });
    fetch('/api/testimonials').then(r => r.json()).then(d => { if (Array.isArray(d)) setTestimonials(d); });
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    await fetch('/api/homepage', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2500);
  };

  const saveTestimonial = async () => {
    if (!tForm) return;
    setTSaving(true);
    if (tForm.id) {
      await fetch(`/api/testimonials/${tForm.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tForm) });
    } else {
      await fetch('/api/testimonials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tForm) });
    }
    setTSaving(false); setTForm(null);
    fetch('/api/testimonials').then(r => r.json()).then(d => { if (Array.isArray(d)) setTestimonials(d); });
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  const field = (label: string, key: keyof HomepageSettings, multiline = false) => (
    <div key={key}>
      <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1.5">{label}</label>
      {multiline ? (
        <textarea value={settings[key] as string} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))} rows={4}
          className="w-full px-4 py-3 border border-brand-blush rounded-sm text-sm text-brand-dark bg-white focus:outline-none focus:border-brand-rose transition-colors resize-none" />
      ) : (
        <input type="text" value={settings[key] as string} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))}
          className="w-full px-4 py-3 border border-brand-blush rounded-sm text-sm text-brand-dark bg-white focus:outline-none focus:border-brand-rose transition-colors" />
      )}
    </div>
  );

  return (
    <div className="p-8">
      <AdminHeader title="Settings" subtitle="Manage homepage content and testimonials" />

      <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        {(['homepage', 'testimonials'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-md text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-muted hover:text-brand-dark'}`}>
            {t === 'homepage' ? 'Homepage Content' : 'Testimonials'}
          </button>
        ))}
      </div>

      {tab === 'homepage' && (
        <div className="bg-white rounded-lg border border-gray-100 p-6 max-w-2xl space-y-5">
          {field('Announcement Bar Text', 'announcementText')}
          <hr className="border-gray-100" />
          {field('Hero Title', 'heroTitle')}
          {field('Hero Subtitle', 'heroSubtitle', true)}
          {field('Hero CTA Primary', 'heroCtaPrimary')}
          {field('Hero CTA Secondary', 'heroCtaSecondary')}
          <hr className="border-gray-100" />
          {field('About Title', 'aboutTitle')}
          {field('About Body', 'aboutBody', true)}
          <hr className="border-gray-100" />
          {field('Custom Order Title', 'customOrderTitle')}
          {field('Custom Order Body', 'customOrderBody', true)}
          <div className="flex items-center gap-3 pt-2">
            <button onClick={saveSettings} disabled={saving}
              className="bg-brand-dark text-brand-cream text-xs uppercase tracking-widest px-8 py-3 rounded-sm hover:bg-brand-rose transition-colors disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            {saved && <span className="text-brand-sage text-sm font-medium">✓ Saved!</span>}
          </div>
        </div>
      )}

      {tab === 'testimonials' && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => setTForm({ rating: 5, isActive: true, sortOrder: 0 })}
              className="flex items-center gap-2 bg-brand-dark text-brand-cream text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-brand-rose transition-colors">
              <Plus size={14} /> Add Testimonial
            </button>
          </div>

          {tForm !== null && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 space-y-4">
                <h2 className="font-semibold text-brand-dark">{tForm.id ? 'Edit' : 'New'} Testimonial</h2>
                {[['Author', 'author'], ['City', 'city']].map(([label, key]) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1">{label}</label>
                    <input value={(tForm as any)[key] ?? ''} onChange={e => setTForm(f => ({ ...f, [key]: e.target.value }))}
                      className="w-full border border-brand-blush px-3 py-2 rounded-sm text-sm focus:outline-none focus:border-brand-rose" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1">Quote</label>
                  <textarea value={tForm.text ?? ''} onChange={e => setTForm(f => ({ ...f, text: e.target.value }))} rows={3}
                    className="w-full border border-brand-blush px-3 py-2 rounded-sm text-sm focus:outline-none focus:border-brand-rose resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(n => (
                      <button key={n} type="button" onClick={() => setTForm(f => ({ ...f, rating: n }))}>
                        <Star size={20} className={(tForm.rating ?? 5) >= n ? 'fill-brand-rose text-brand-rose' : 'text-gray-200'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={saveTestimonial} disabled={tSaving}
                    className="flex-1 bg-brand-dark text-brand-cream text-xs uppercase tracking-widest py-2.5 rounded-sm hover:bg-brand-rose transition-colors disabled:opacity-50">
                    {tSaving ? 'Saving...' : 'Save'}
                  </button>
                  <button onClick={() => setTForm(null)}
                    className="px-5 border border-gray-200 text-brand-muted text-xs uppercase rounded-sm hover:border-brand-rose hover:text-brand-rose transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
            {testimonials.length === 0 ? (
              <p className="p-8 text-center text-brand-muted text-sm">No testimonials yet.</p>
            ) : testimonials.map(t => (
              <div key={t.id} className="flex items-start gap-4 px-5 py-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-brand-dark text-sm">{t.author}</span>
                    <span className="text-xs text-brand-muted">· {t.city}</span>
                    <span className="text-xs text-brand-rose">{'★'.repeat(t.rating)}</span>
                  </div>
                  <p className="text-sm text-brand-muted italic line-clamp-2">"{t.text}"</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => { setTForm(t); }}
                    className="p-1.5 rounded hover:bg-brand-pale text-brand-muted hover:text-brand-rose transition-colors">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => deleteTestimonial(t.id)}
                    className="p-1.5 rounded hover:bg-red-50 text-brand-muted hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
