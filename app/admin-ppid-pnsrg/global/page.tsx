'use client';

import { useEffect, useState } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { FiSave, FiUploadCloud } from 'react-icons/fi';

type GlobalForm = {
  siteName: string;
  siteSubName: string;
  logoUrl: string;
  primaryColor: string;
};

export default function AdminGlobalPage() {
  const { data, saveToServer, isSaving } = useWebsite();
  const [form, setForm] = useState<GlobalForm | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (data?.global) {
      setForm({
        siteName: data.global.siteName ?? '',
        siteSubName: data.global.siteSubName ?? '',
        logoUrl: data.global.logoUrl ?? '',
        primaryColor: data.global.primaryColor ?? '#2563eb',
      });
    }
  }, [data?.global]);

  if (!form) return <p className="p-10">Memuat...</p>;

  const setField = (key: keyof GlobalForm, value: string) => {
    setForm((prev) => prev ? { ...prev, [key]: value } : prev);
    setSaved(false);
    setError('');
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.url) {
        throw new Error(result.error || 'Upload logo gagal');
      }

      setField('logoUrl', result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload logo gagal');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const handleSave = async () => {
    setError('');
    setSaved(false);

    const updated = {
      ...data,
      global: {
        ...data.global,
        ...form,
      },
    };

    try {
      await saveToServer(updated);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan perubahan');
    }
  };

  return (
    <div className="max-w-3xl">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Identitas Website</h2>
        <p className="text-sm text-slate-500">
          Atur nama situs, sub-nama, logo dan identitas lain.
        </p>
      </header>

      <div className="space-y-5 rounded-xl border bg-white p-6 shadow">
        <Field label="Nama Website">
          <input
            value={form.siteName}
            onChange={(e) => setField('siteName', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Sub Nama">
          <input
            value={form.siteSubName}
            onChange={(e) => setField('siteSubName', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Warna Utama">
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={form.primaryColor || '#2563eb'}
              onChange={(e) => setField('primaryColor', e.target.value)}
              className="h-10 w-14 cursor-pointer"
            />
            <input
              value={form.primaryColor}
              onChange={(e) => setField('primaryColor', e.target.value)}
              className="input flex-1"
            />
          </div>
        </Field>

        <Field label="Logo Website">
          {form.logoUrl && (
            <img
              src={form.logoUrl}
              alt="Logo website"
              className="mb-3 h-24 rounded border bg-slate-50 p-2 object-contain"
            />
          )}
          <div className="flex gap-2">
            <input
              value={form.logoUrl}
              readOnly
              className="input flex-1 text-slate-500"
            />
            <label className="flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-4 py-2 text-sm text-white">
              {uploading ? 'Upload...' : <><FiUploadCloud /> Upload</>}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </Field>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <div className="flex items-center justify-end gap-3 border-t pt-4">
          {saved && <span className="text-sm text-green-600">✓ Tersimpan</span>}
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || uploading}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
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
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      {children}
    </div>
  );
}
