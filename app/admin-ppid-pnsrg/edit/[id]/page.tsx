'use client';

import { useState, useEffect } from 'react';
import { useWebsite } from '@/context/WebsiteContext';
import { useRouter, useParams } from 'next/navigation';

import {
  FiArrowLeft,
  FiSave,
  FiPlus,
  FiTrash2,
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
  const params = useParams();

  const id = params.id as string;

  const [form, setForm] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (data?.pages) {
      const page = data.pages.find(
        (item: any) => item.id === id
      );

      if (page) {
        setForm({
          ...page,
          links: page.links || [],
        });
      }
    }
  }, [data, id]);

  if (!form) {
    return <p className="p-10">Memuat...</p>;
  }

  const set = (key: string, value: any) => {
    setForm((previous: any) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.url) {
        throw new Error(
          result.error || 'Upload gambar gagal'
        );
      }

      set('heroImage', result.url);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Gagal mengunggah gambar.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const addLink = () => {
    set('links', [
      ...(form.links || []),
      {
        id: Date.now().toString(),
        label: '',
        url: '',
      },
    ]);
  };

  const updateLink = (
    index: number,
    key: string,
    value: string
  ) => {
    const updatedLinks = [...(form.links || [])];

    updatedLinks[index] = {
      ...updatedLinks[index],
      [key]: value,
    };

    set('links', updatedLinks);
  };

  const removeLink = (index: number) => {
    const updatedLinks = (form.links || []).filter(
      (_: any, currentIndex: number) =>
        currentIndex !== index
    );

    set('links', updatedLinks);
  };

  const handleSave = async () => {
    if (isSaving) return;

    const updated = {
      ...data,
      pages: data.pages.map((page: any) =>
        page.id === id ? form : page
      ),
    };

    try {
      await saveToServer(updated);

      setData(updated);

      alert('Halaman berhasil disimpan.');

      router.push('/admin-ppid-pnsrg/pages');
    } catch (error) {
      console.error('Gagal menyimpan halaman:', error);

      alert(
        'Gagal menyimpan perubahan. Silakan coba lagi.'
      );
    }
  };

  return (
    <div className="max-w-4xl">
      <button
        type="button"
        onClick={() =>
          router.push('/admin-ppid-pnsrg/pages')
        }
        className="mb-4 flex items-center gap-2 text-slate-500 hover:text-blue-600"
      >
        <FiArrowLeft />
        Kembali
      </button>

      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Edit: {form.menuTitle}
        </h2>

        <p className="text-sm text-slate-500">
          Mengubah konten halaman “{form.slug}”.
        </p>
      </header>

      <div className="space-y-5 rounded-xl border bg-white p-6 shadow">
        <Field label="Judul Hero">
          <input
            value={form.heroTitle || ''}
            onChange={(event) =>
              set('heroTitle', event.target.value)
            }
            className="input"
          />
        </Field>

        <Field label="Paragraf">
          <textarea
            rows={4}
            value={form.heroSubtitle || ''}
            onChange={(event) =>
              set('heroSubtitle', event.target.value)
            }
            className="input"
          />
        </Field>

        <Field label="Gambar Ilustrasi">
          {form.heroImage && (
            <img
              src={form.heroImage}
              alt="Preview gambar hero"
              className="mb-3 h-40 rounded border object-cover"
            />
          )}

          <div className="flex gap-2">
            <input
              value={form.heroImage || ''}
              readOnly
              className="input flex-1 text-slate-500"
            />

            <label className="flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-4 py-2 text-sm text-white">
              {uploading ? (
                'Upload...'
              ) : (
                <>
                  <FiUploadCloud />
                  Upload
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </Field>

        <div className="border-t pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">
              Daftar Link
            </h3>

            <button
              type="button"
              onClick={addLink}
              className="flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            >
              <FiPlus />
              Tambah
            </button>
          </div>

          {!form.links?.length ? (
            <p className="text-sm italic text-slate-400">
              Belum ada link.
            </p>
          ) : (
            <div className="space-y-2">
              {form.links.map(
                (link: any, index: number) => (
                  <div
                    key={link.id || index}
                    className="flex flex-col items-start gap-2 rounded border bg-slate-50 p-2 md:flex-row md:items-center"
                  >
                    <input
                      placeholder="Label"
                      value={link.label || ''}
                      onChange={(event) =>
                        updateLink(
                          index,
                          'label',
                          event.target.value
                        )
                      }
                      className="input flex-1"
                    />

                    <input
                      placeholder="URL"
                      value={link.url || ''}
                      onChange={(event) =>
                        updateLink(
                          index,
                          'url',
                          event.target.value
                        )
                      }
                      className="input flex-[2] font-mono text-blue-700"
                    />

                    <button
                      type="button"
                      onClick={() => removeLink(index)}
                      className="p-2 text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="flex justify-end border-t pt-4">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || uploading}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiSave />

            {isSaving
              ? 'Menyimpan...'
              : 'Simpan Halaman'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>

      {children}
    </div>
  );
}
