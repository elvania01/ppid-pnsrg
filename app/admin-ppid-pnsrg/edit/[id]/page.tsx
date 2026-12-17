'use client';
import { useState, useEffect } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { useRouter, useParams } from 'next/navigation';
import {
  FiArrowLeft, FiSave, FiPlus, FiTrash2, FiUploadCloud
} from 'react-icons/fi';

export default function EditPage() {
  const { data, setData } = useWebsite();
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (data?.pages) {
      const page = data.pages.find((p: any) => p.id === id);
      if (page) setForm({ ...page, links: page.links || [] });
    }
  }, [data, id]);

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
      const r = await res.json();
      if (r.url) set('heroImage', r.url);
    } finally {
      setUploading(false);
    }
  };

  const addLink = () =>
    set('links', [...form.links, { id: Date.now().toString(), label: '', url: '' }]);

  const updateLink = (i: number, k: string, v: string) => {
    const arr = [...form.links];
    arr[i][k] = v;
    set('links', arr);
  };

  const removeLink = (i: number) =>
    set('links', form.links.filter((_: any, idx: number) => idx !== i));

  const handleSave = async () => {
    const updated = {
      ...data,
      pages: data.pages.map((p: any) => (p.id === id ? form : p)),
    };
    setData(updated);
    await fetch('/api/website', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    router.push('/admin-ppid-pnsrg/pages');
  };

  return (
    <div className="max-w-4xl">
      <button
        onClick={() => router.push('/admin-ppid-pnsrg/pages')}
        className="flex items-center gap-2 text-slate-500 mb-4 hover:text-blue-600"
      >
        <FiArrowLeft /> Kembali
      </button>

      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Edit: {form.menuTitle}
        </h2>
        <p className="text-sm text-slate-500">
          Mengubah konten halaman “{form.slug}”.
        </p>
      </header>

      <div className="bg-white rounded-xl shadow border p-6 space-y-5">
        <Field label="Judul Hero">
          <input
            value={form.heroTitle || ''}
            onChange={(e) => set('heroTitle', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Paragraf">
          <textarea
            rows={4}
            value={form.heroSubtitle || ''}
            onChange={(e) => set('heroSubtitle', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Gambar Ilustrasi">
          {form.heroImage && (
            <img
              src={form.heroImage}
              alt="preview"
              className="h-40 rounded border object-cover mb-3"
            />
          )}
          <div className="flex gap-2">
            <input
              value={form.heroImage || ''}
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

        <div className="border-t pt-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800">Daftar Link</h3>
            <button
              onClick={addLink}
              className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded flex items-center gap-1"
            >
              <FiPlus /> Tambah
            </button>
          </div>

          {form.links.length === 0 ? (
            <p className="text-sm text-slate-400 italic">Belum ada link.</p>
          ) : (
            <div className="space-y-2">
              {form.links.map((l: any, i: number) => (
                <div
                  key={l.id}
                  className="flex flex-col md:flex-row gap-2 items-start md:items-center bg-slate-50 border rounded p-2"
                >
                  <input
                    placeholder="Label"
                    value={l.label}
                    onChange={(e) => updateLink(i, 'label', e.target.value)}
                    className="input flex-1"
                  />
                  <input
                    placeholder="URL"
                    value={l.url}
                    onChange={(e) => updateLink(i, 'url', e.target.value)}
                    className="input flex-[2] font-mono text-blue-700"
                  />
                  <button
                    onClick={() => removeLink(i)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4 border-t">
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700"
          >
            <FiSave /> Simpan Halaman
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1 text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}