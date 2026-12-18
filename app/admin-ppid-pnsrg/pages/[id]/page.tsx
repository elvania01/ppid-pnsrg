
'use client';

import { useState, useEffect } from 'react';
import { useWebsite, PageItem } from '@/context/WebsiteContext';
import { useRouter, useParams } from 'next/navigation';
import {
  FiArrowLeft,
  FiSave,
  FiUploadCloud,
} from 'react-icons/fi';

export default function EditPage() {
  const {
    data,
    setData,
    saveToServer,
    isSaving,
  } = useWebsite();

  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [form, setForm] = useState<PageItem | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (data?.pages && id) {
      const page = data.pages.find((p) => p.id === id);

      if (page) {
        setForm({ ...page });
      }
    }
  }, [data, id]);

  if (!form) {
    return (
      <p className="p-10 text-center">
        Memuat data...
      </p>
    );
  }

  const set = (key: keyof PageItem, val: any) => {
    setForm((prev) =>
      prev ? { ...prev, [key]: val } : prev
    );
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof PageItem
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    const fd = new FormData();
    fd.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: fd,
      });

      const result = await res.json();

      if (!res.ok || !result.url) {
        throw new Error(
          result.error || 'Gagal mengunggah gambar'
        );
      }

      set(field, result.url);

      alert('Gambar berhasil diunggah!');
    } catch (error) {
      console.error('Upload error:', error);

      alert(
        error instanceof Error
          ? error.message
          : 'Gagal mengunggah gambar'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async () => {
    if (!form || isSaving) return;

    try {
      const updated = {
        ...data,
        pages: data.pages.map((p) =>
          p.id === id ? form : p
        ),
      };

      await saveToServer(updated);
      setData(updated);
      alert('Halaman berhasil disimpan!');

      router.push('/admin-ppid-pnsrg/navbar');
    } catch (error) {
      console.error('Gagal menyimpan halaman:', error);

      alert(
        error instanceof Error
          ? error.message
          : 'Gagal menyimpan halaman. Silakan coba lagi.'
      );
    }
  };

  const isHalamanGambar = [
    '/standar-pelayanan/maklumat-pelayanan',
    '/profil/struktur-ppid',
    '/informasi-publik/prosedur-permohonan',
    '/informasi-publik/keberatan-informasi',
    '/informasi-publik/sengketa-informasi',
    '/standar-pelayanan/SOP-pelayanan-disabilitas',
  ].includes(form.slug);

  const isHalamanIframe = [
    '/informasi-publik/daftar-informasi-publik',
    '/regulasi/penetapan-sk',
  ].includes(form.slug);

  const isHalamanLink = [
    '/standar-pelayanan/SOP-PPID',
    '/laporan/informasi-akses',
    '/laporan/laporan-bulanan',
    '/laporan/survei-IKM-IPAK',
    '/laporan/laporan-layanan',
    '/laporan/laporan-hasil',
    '/informasi-publik/informasi-berkala',
    '/informasi-publik/formulir-permohonan',
    '/informasi-publik/formulir-keberatan',
  ].includes(form.slug);

  // Halaman dengan konten teks
  const isHalamanTeks = [
    '/profil/profil-singkat',
    '/profil/tugas-wewenang',
    '/profil/visi-misi',
    '/regulasi/daftar-rancangan',
    '/informasi-publik/informasi-serta-merta',
    '/informasi-publik/informasi-tersedia',
    '/informasi-publik/informasi-dikecualikan',
    '/standar-pelayanan/SOP-peringatan-dini',
    '/standar-pelayanan/jam-kerja-pelayanan',
  ].includes(form.slug);

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <button
        onClick={() =>
          router.push('/admin-ppid-pnsrg/navbar')
        }
        className="flex items-center gap-2 text-slate-500 mb-4 hover:text-blue-600"
      >
        <FiArrowLeft />
        Kembali ke Daftar Halaman
      </button>
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Edit: {form.menuTitle}
        </h2>

        <p className="text-sm text-slate-500">
          Slug: {form.slug}
        </p>
      </header>

      <div className="bg-white rounded-xl shadow border p-6 space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Judul Hero
            </label>

            <input
              value={form.heroTitle || ''}
              onChange={(e) =>
                set('heroTitle', e.target.value)
              }
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Paragraf Pembuka
            </label>

            <textarea
              rows={2}
              value={form.heroSubtitle || ''}
              onChange={(e) =>
                set('heroSubtitle', e.target.value)
              }
              className="w-full border p-2 rounded"
            />
          </div>
        </div>
        <hr />
        {isHalamanGambar && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-blue-700">
              Upload Gambar / Diagram
            </h3>

            <div className="border p-4 rounded bg-slate-50">
              <label className="block text-sm font-medium mb-2">
                Preview Gambar Saat Ini
              </label>

              {form.customImage ? (
                <img
                  src={form.customImage}
                  alt="Preview"
                  className="h-40 object-contain border rounded mb-3 bg-white"
                />
              ) : (
                <p className="text-sm text-slate-400 italic mb-3">
                  Belum ada gambar.
                </p>
              )}

              <div className="flex gap-2">
                <input
                  value={form.customImage || ''}
                  readOnly
                  className="flex-1 border p-2 rounded text-sm text-slate-500"
                  placeholder="URL Gambar..."
                />

                <label className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer flex items-center gap-2 text-sm">
                  {uploading ? (
                    'Upload...'
                  ) : (
                    <>
                      <FiUploadCloud />
                      Pilih Gambar
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={(e) =>
                      handleUpload(e, 'customImage')
                    }
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            {form.slug ===
              '/informasi-publik/prosedur-permohonan' && (
              <div className="border p-4 rounded bg-slate-50 mt-4">
                <label className="block text-sm font-medium mb-2">
                  Preview Gambar Kedua (Prosedur Biasa)
                </label>

                {form.customImage2 ? (
                  <img
                    src={form.customImage2}
                    alt="Preview 2"
                    className="h-40 object-contain border rounded mb-3 bg-white"
                  />
                ) : (
                  <p className="text-sm text-slate-400 italic mb-3">
                    Belum ada gambar.
                  </p>
                )}

                <div className="flex gap-2">
                  <input
                    value={form.customImage2 || ''}
                    readOnly
                    className="flex-1 border p-2 rounded text-sm text-slate-500"
                    placeholder="URL Gambar Kedua..."
                  />

                  <label className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer flex items-center gap-2 text-sm">
                    {uploading ? (
                      'Upload...'
                    ) : (
                      <>
                        <FiUploadCloud />
                        Pilih Gambar
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) =>
                        handleUpload(e, 'customImage2')
                      }
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        )}
        {isHalamanIframe && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-blue-700">
              Link Dokumen (Iframe PDF)
            </h3>

            <p className="text-sm text-slate-500">
              Masukkan URL Google Drive (pastikan diakhiri
              dengan <code>/preview</code>).
            </p>

            <div className="flex gap-2">
              <input
                value={form.customImage || ''}
                onChange={(e) =>
                  set('customImage', e.target.value)
                }
                className="flex-1 border p-2 rounded text-sm"
                placeholder="https://drive.google.com/file/d/.../preview"
              />
            </div>

            {form.customImage && (
              <div className="mt-4 border rounded bg-slate-100 p-2">
                <p className="text-xs text-slate-500 mb-2">
                  Preview Iframe:
                </p>

                <iframe
                  src={form.customImage}
                  className="w-full h-64 border"
                  title="Preview"
                />
              </div>
            )}
          </div>
        )}
        {isHalamanLink && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-blue-700">
              Edit Daftar Link (JSON)
            </h3>

            <p className="text-sm text-slate-500">
              Data ini sudah terisi otomatis. Anda bisa
              mengubah URL atau teks. Pastikan format JSON valid.
            </p>

            <textarea
              rows={15}
              value={JSON.stringify(
                form.customData || [],
                null,
                2
              )}
              onChange={(e) => {
                try {
                  set(
                    'customData',
                    JSON.parse(e.target.value)
                  );
                } catch {
                }
              }}
              className="w-full border p-3 rounded font-mono text-sm bg-slate-50"
            />
          </div>
        )}
        {isHalamanTeks && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-blue-700">
              Edit Teks (HTML)
            </h3>

            <p className="text-sm text-slate-500">
              Data ini sudah terisi otomatis. Anda bisa
              mengubah teks atau menambahkan tag HTML.
            </p>

            <textarea
              rows={15}
              value={form.customText || ''}
              onChange={(e) =>
                set('customText', e.target.value)
              }
              className="w-full border p-3 rounded font-mono text-sm bg-slate-50"
            />
          </div>
        )}

        <div className="flex justify-end pt-4 border-t">
          <button
            onClick={handleSave}
            disabled={isSaving || uploading}
            className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSave />

            {isSaving
              ? 'Menyimpan...'
              : 'Simpan Perubahan'}
          </button>
        </div>

      </div>
    </div>
  );
}
