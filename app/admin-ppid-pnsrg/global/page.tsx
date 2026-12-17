'use client';
import { useState, useEffect } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { FiSave, FiUploadCloud } from 'react-icons/fi';

export default function AdminGlobalPage() {
  const { data, setData, saveToServer, isSaving } = useWebsite();
  const [form, setForm] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.global) setForm({ ...data.global });
  }, [data]);

  if (!form) return <p className="p-10">Memuat...</p>;

  const set = (key: string, val: any) =>
    setForm((prev: any) => ({ ...prev, [key]: val }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const resData = await res.json();
      if (resData.url) set('logoUrl', resData.url);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setData({ ...data, global: { ...data.global, ...form } });
    await saveToServer();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Identitas Website</h2>
        <p className="text-sm text-slate-500">
          Atur nama situs, sub-nama, logo dan identitas lain.
        </p>
      </header>

      <div className="bg-white rounded-xl shadow border p-6 space-y-5">
        <Field label="Nama Website">
          <input
            value={form.siteName || ''}
            onChange={(e) => set('siteName', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Sub Nama">
          <input
            value={form.siteSubName || ''}
            onChange={(e) => set('siteSubName', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Logo Website">
          {form.logoUrl && (
            <img
              src={form.logoUrl}
              alt="Logo"
              className="h-24 object-contain border rounded p-2 mb-3 bg-slate-50"
            />
          )}
          <div className="flex gap-2">
            <input
              value={form.logoUrl || ''}
              readOnly
              className="input flex-1 text-slate-500"
            />
            <label className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer flex items-center gap-2 text-sm">
              {uploading ? 'Upload...' : <><FiUploadCloud /> Upload</>}
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </div>
        </Field>

        <div className="flex items-center justify-end gap-3 pt-4 border-t">
          {saved && <span className="text-green-600 text-sm">✓ Tersimpan</span>}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700"
          >
            <FiSave /> {isSaving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1 text-slate-700">{label}</label>
      {children}
    </div>
  );
}