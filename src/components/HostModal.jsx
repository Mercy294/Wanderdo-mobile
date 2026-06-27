import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CATEGORIES } from '@/data/categories';

export default function HostModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', experience_title: '', category: 'Culinary', location: '', price: '', description: '' });
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const submit = async () => {
    setErr('');
    if (!form.name || !form.email || !form.experience_title) {
      setErr('Please fill in your name, email and experience title.');
      return;
    }
    setLoading(true);
    await supabase.from('experience_hosts').insert({
      name: form.name, email: form.email, phone: form.phone || null,
      experience_title: form.experience_title, category: form.category,
      location: form.location, price: form.price ? parseInt(form.price) : null,
      description: form.description, status: 'pending',
    });
    fetch('https://famous.ai/api/crm/6a3e43d837d3c1bbffb17e9f/subscribe', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email, name: form.name || undefined, phone: form.phone || undefined, sms_opt_in: true, source: 'host-signup', tags: ['host'] }),
    }).catch(() => {});
    setLoading(false);
    setDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-bold text-lg text-gray-900">Become a host</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>

        {done ? (
          <div className="text-center py-10 px-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8 text-emerald-600" /></div>
            <h3 className="text-xl font-extrabold text-gray-900">Application received!</h3>
            <p className="text-gray-500 mt-2 max-w-xs mx-auto">Our team will review your experience and reach out at {form.email} within 48 hours.</p>
            <button onClick={onClose} className="mt-6 px-6 py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800">Close</button>
          </div>
        ) : (
          <div className="p-5 space-y-3">
            <p className="text-sm text-gray-500">List your experience and start earning. You keep 85% — we take a simple 15% commission per booking.</p>
            <div className="grid grid-cols-2 gap-3">
              <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" className="px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
              <input value={form.email} onChange={(e) => set('email', e.target.value)} type="email" placeholder="Email" className="px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
            </div>
            <input value={form.phone} onChange={(e) => set('phone', e.target.value)} type="tel" placeholder="Phone number (optional)" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
            <input value={form.experience_title} onChange={(e) => set('experience_title', e.target.value)} placeholder="Experience title" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={form.category} onChange={(e) => set('category', e.target.value)} className="px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm">
                {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
              <input value={form.price} onChange={(e) => set('price', e.target.value)} type="number" placeholder="Price per person ($)" className="px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
            </div>
            <input value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="Location (city, country)" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm" />
            <textarea value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Describe your experience..." rows={3} className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-orange-300 text-sm resize-none" />
            {err && <p className="text-sm text-rose-600">{err}</p>}
            <button onClick={submit} disabled={loading} className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold disabled:opacity-60">
              {loading ? 'Submitting...' : 'Submit application'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
