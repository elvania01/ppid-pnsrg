'use client';

import { useState, useEffect } from 'react';
import { useWebsite, NavbarItem, NavbarChild } from '@/context/WebsiteContext';
import {
  FiSave,
  FiPlus,
  FiTrash2,
  FiChevronDown,
  FiChevronUp,
  FiMenu,
  FiEdit,
  FiLink,
} from 'react-icons/fi';
import Link from 'next/link';

export default function AdminNavbarPage() {
  const { data, setData, saveToServer, isSaving } = useWebsite();

  const [expanded, setExpanded] = useState<string | null>(null);
  const [linksMap, setLinksMap] = useState<Record<string, any[]>>({});

  const menus: NavbarItem[] = Array.isArray(data?.navbar)
    ? data.navbar
    : [];

  const pages = Array.isArray(data?.pages) ? data.pages : [];

  useEffect(() => {
    if (!Array.isArray(data?.pages)) return;

    setLinksMap((prev) => {
      const next = { ...prev };

      data.pages.forEach((p: any) => {
        if (next[p.slug] === undefined) {
          next[p.slug] = Array.isArray(p.customData)
            ? p.customData
            : [];
        }
      });

      return next;
    });
  }, [data?.pages]);

  const updateNavbar = (newMenus: NavbarItem[]) => {
    setData({
      ...data,
      navbar: newMenus,
    });
  };

  const saveAll = async () => {
    if (isSaving) return;

    try {
      const mergedPages = pages.map((p: any) => ({
        ...p,
        customData:
          linksMap[p.slug] !== undefined
            ? linksMap[p.slug]
            : Array.isArray(p.customData)
              ? p.customData
              : [],
      }));

      const newData = {
        ...data,
        navbar: menus,
        pages: mergedPages,
      };

      setData(newData);

      await saveToServer(newData);

      alert('Perubahan berhasil disimpan!');
    } catch (error) {
      console.error('Gagal menyimpan navbar:', error);
      alert('Terjadi kesalahan saat menyimpan perubahan!');
    }
  };

  const addMenu = () => {
    updateNavbar([
      ...menus,
      {
        id: Date.now().toString(),
        label: 'Menu Baru',
        href: '/',
        children: [],
      },
    ]);
  };

  const removeMenu = (i: number) => {
    if (confirm('Hapus menu ini beserta submenunya?')) {
      updateNavbar(menus.filter((_, idx) => idx !== i));
    }
  };

  const updateMenu = (
    i: number,
    k: keyof NavbarItem,
    v: any
  ) => {
    const arr = [...menus];

    arr[i] = {
      ...arr[i],
      [k]: v,
    };

    updateNavbar(arr);
  };

  const addChild = (i: number) => {
    const arr = [...menus];
    const children = arr[i].children
      ? [...arr[i].children]
      : [];

    arr[i] = {
      ...arr[i],
      children: [
        ...children,
        {
          id: Date.now().toString(),
          label: 'Submenu Baru',
          href: '/',
        },
      ],
    };

    updateNavbar(arr);
  };

  const updateChild = (
    i: number,
    j: number,
    k: keyof NavbarChild,
    v: string
  ) => {
    const arr = [...menus];
    const children = [...(arr[i].children || [])];

    children[j] = {
      ...children[j],
      [k]: v,
    };

    arr[i] = {
      ...arr[i],
      children,
    };

    updateNavbar(arr);
  };

  const removeChild = (i: number, j: number) => {
    const arr = [...menus];

    const children = (arr[i].children || []).filter(
      (_, idx) => idx !== j
    );

    arr[i] = {
      ...arr[i],
      children,
    };

    updateNavbar(arr);
  };

  const getPageBySlug = (slug: string) =>
    pages.find((p: any) => p.slug === slug);

  const getPageIdBySlug = (slug: string) =>
    getPageBySlug(slug)?.id || null;

  const getLinks = (slug: string): any[] => {
    if (linksMap[slug] !== undefined) {
      return linksMap[slug];
    }

    const page = getPageBySlug(slug);

    return Array.isArray(page?.customData)
      ? page.customData
      : [];
  };

  const setLinks = (slug: string, newLinks: any[]) => {
    setLinksMap((prev) => ({
      ...prev,
      [slug]: newLinks,
    }));
  };

  const detectShape = (
    arr: any[]
  ): 'empty' | 'flat' | 'group-bulanan' | 'group-items' | 'tahun' => {
    if (!Array.isArray(arr) || arr.length === 0) {
      return 'empty';
    }

    const first = arr[0];

    if (first.items && Array.isArray(first.items)) {
      return 'group-items';
    }

    if (first.link && typeof first.link === 'object') {
      return 'group-bulanan';
    }

    if (first.tahun !== undefined) {
      return 'tahun';
    }

    return 'flat';
  };

  const addFlat = (slug: string) => {
    setLinks(slug, [
      ...getLinks(slug),
      {
        judul: 'Link Baru',
        link: '#',
      },
    ]);
  };

  const updateFlat = (
    slug: string,
    idx: number,
    field: string,
    val: string
  ) => {
    const arr = [...getLinks(slug)];

    arr[idx] = {
      ...arr[idx],
      [field]: val,
    };

    setLinks(slug, arr);
  };

  const removeFlat = (slug: string, idx: number) => {
    setLinks(
      slug,
      getLinks(slug).filter((_, i) => i !== idx)
    );
  };

  const updateGroupName = (
    slug: string,
    groupIdx: number,
    field: string,
    val: string
  ) => {
    const arr = [...getLinks(slug)];

    arr[groupIdx] = {
      ...arr[groupIdx],
      [field]: val,
    };

    setLinks(slug, arr);
  };

  const updateGroupBulanan = (
    slug: string,
    groupIdx: number,
    key: string,
    val: string
  ) => {
    const arr = [...getLinks(slug)];

    arr[groupIdx] = {
      ...arr[groupIdx],
      link: {
        ...arr[groupIdx].link,
        [key]: val,
      },
    };

    setLinks(slug, arr);
  };

  const updateGroupItem = (
    slug: string,
    groupIdx: number,
    itemIdx: number,
    field: string,
    val: string
  ) => {
    const arr = [...getLinks(slug)];
    const items = [...(arr[groupIdx].items || [])];

    items[itemIdx] = {
      ...items[itemIdx],
      [field]: val,
    };

    arr[groupIdx] = {
      ...arr[groupIdx],
      items,
    };

    setLinks(slug, arr);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FiMenu className="text-blue-600" />
            Menu Navbar
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Kelola menu, submenu, dan link konten di dalamnya.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={addMenu}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <FiPlus />
            Menu Baru
          </button>

          <button
            onClick={saveAll}
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50"
          >
            <FiSave />
            {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </header>

      <div className="space-y-4">
        {menus.map((m, i) => (
          <div
            key={m.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-3 p-4 bg-slate-50/50">
              <div className="flex-1 flex gap-3">
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                    Label Menu
                  </label>

                  <input
                    value={m.label}
                    onChange={(e) =>
                      updateMenu(i, 'label', e.target.value)
                    }
                    className="w-full border border-slate-300 p-2 rounded-lg font-semibold text-slate-800"
                  />
                </div>

                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                    URL (Href)
                  </label>

                  <input
                    value={m.href}
                    onChange={(e) =>
                      updateMenu(i, 'href', e.target.value)
                    }
                    className="w-full border border-slate-300 p-2 rounded-lg font-mono text-blue-700 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 md:mt-5">
                <button
                  onClick={() =>
                    setExpanded(
                      expanded === m.id ? null : m.id
                    )
                  }
                  className={`px-3 py-2 rounded-lg flex items-center gap-1 text-sm font-medium ${
                    expanded === m.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  Submenu
                  {expanded === m.id ? (
                    <FiChevronUp />
                  ) : (
                    <FiChevronDown />
                  )}
                </button>

                <button
                  onClick={() => removeMenu(i)}
                  className="p-2 text-red-500 hover:bg-red-100 rounded-lg"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>

            {expanded === m.id && (
              <div className="bg-white border-t border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-700">
                    Submenu untuk "{m.label}"
                  </h4>

                  <button
                    onClick={() => addChild(i)}
                    className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1"
                  >
                    <FiPlus size={16} />
                    Tambah Submenu
                  </button>
                </div>

                {(m.children || []).length === 0 ? (
                  <p className="text-sm text-slate-400 italic bg-slate-50 p-4 rounded-lg text-center border border-dashed">
                    Belum ada submenu.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {(m.children || []).map((c, j) => {
                      const linkedPageId = getPageIdBySlug(c.href);
                      const linkedPage = getPageBySlug(c.href);
                      const links = getLinks(c.href);
                      const shape = detectShape(links);

                      return (
                        <div
                          key={c.id}
                          className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden"
                        >
                          <div className="flex flex-col md:flex-row items-center gap-3 p-2">
                            <span className="text-slate-400 font-mono text-xs w-6 text-center hidden md:block">
                              {j + 1}.
                            </span>

                            <input
                              placeholder="Label Submenu"
                              value={c.label}
                              onChange={(e) =>
                                updateChild(
                                  i,
                                  j,
                                  'label',
                                  e.target.value
                                )
                              }
                              className="flex-1 w-full border border-slate-300 p-2 rounded-lg text-sm bg-white"
                            />

                            <input
                              placeholder="URL (Href)"
                              value={c.href}
                              onChange={(e) =>
                                updateChild(
                                  i,
                                  j,
                                  'href',
                                  e.target.value
                                )
                              }
                              className="flex-1 w-full border border-slate-300 p-2 rounded-lg font-mono text-sm text-blue-700 bg-white"
                            />

                            <div className="flex items-center gap-1">
                              {linkedPageId ? (
                                <Link
                                  href={`/admin-ppid-pnsrg/pages/${linkedPageId}`}
                                  className="px-3 py-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1"
                                >
                                  <FiEdit size={14} />
                                  Edit Konten
                                </Link>
                              ) : (
                                <span className="px-3 py-2 bg-slate-100 text-slate-400 rounded-lg text-xs">
                                  Tanpa Konten
                                </span>
                              )}

                              <button
                                onClick={() => removeChild(i, j)}
                                className="p-2 text-red-500 hover:bg-red-100 rounded-lg"
                              >
                                <FiTrash2 size={16} />
                              </button>
                            </div>
                          </div>

                          {linkedPage && shape !== 'empty' && (
                            <div className="border-t border-slate-200 bg-white p-3">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="text-xs font-bold text-slate-600 flex items-center gap-1">
                                  <FiLink size={12} />
                                  Daftar Link ({links.length})
                                </h5>

                                {(shape === 'flat' || shape === 'tahun') && (
                                  <button
                                    onClick={() => addFlat(c.href)}
                                    className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded text-[11px] font-semibold flex items-center gap-1"
                                  >
                                    <FiPlus size={12} />
                                    Tambah Link
                                  </button>
                                )}
                              </div>

                              {(shape === 'flat' || shape === 'tahun') && (
                                <div className="space-y-2">
                                  {links.map((link: any, idx: number) => {
                                    const labelKey =
                                      link.judul !== undefined
                                        ? 'judul'
                                        : link.label !== undefined
                                          ? 'label'
                                          : link.nama !== undefined
                                            ? 'nama'
                                            : 'tahun';

                                    const urlKey =
                                      link.link !== undefined
                                        ? 'link'
                                        : link.href !== undefined
                                          ? 'href'
                                          : 'url';

                                    return (
                                      <div
                                        key={idx}
                                        className="flex flex-col md:flex-row gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200"
                                      >
                                        <input
                                          placeholder="Judul"
                                          value={link[labelKey] || ''}
                                          onChange={(e) =>
                                            updateFlat(
                                              c.href,
                                              idx,
                                              labelKey,
                                              e.target.value
                                            )
                                          }
                                          className="flex-1 border border-slate-300 px-2 py-1.5 rounded text-xs bg-white"
                                        />

                                        <input
                                          placeholder="URL"
                                          value={link[urlKey] || ''}
                                          onChange={(e) =>
                                            updateFlat(
                                              c.href,
                                              idx,
                                              urlKey,
                                              e.target.value
                                            )
                                          }
                                          className="flex-1 border border-slate-300 px-2 py-1.5 rounded text-xs font-mono text-blue-600 bg-white"
                                        />

                                        <button
                                          onClick={() =>
                                            removeFlat(c.href, idx)
                                          }
                                          className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                                        >
                                          <FiTrash2 size={14} />
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {shape === 'group-bulanan' &&
                                links.map((grup: any, gIdx: number) => {
                                  const keys = Object.keys(grup.link || {});

                                  return (
                                    <div
                                      key={gIdx}
                                      className="mb-3 bg-slate-50 rounded-lg border border-slate-200 p-3"
                                    >
                                      <div className="flex gap-2 mb-2">
                                        <input
                                          value={grup.kode || ''}
                                          onChange={(e) =>
                                            updateGroupName(
                                              c.href,
                                              gIdx,
                                              'kode',
                                              e.target.value
                                            )
                                          }
                                          className="w-16 border border-slate-300 px-2 py-1 rounded text-xs font-bold"
                                          placeholder="Kode"
                                        />

                                        <input
                                          value={grup.nama || ''}
                                          onChange={(e) =>
                                            updateGroupName(
                                              c.href,
                                              gIdx,
                                              'nama',
                                              e.target.value
                                            )
                                          }
                                          className="flex-1 border border-slate-300 px-2 py-1 rounded text-xs font-semibold"
                                          placeholder="Nama Grup"
                                        />
                                      </div>

                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        {keys.map((key) => (
                                          <div
                                            key={key}
                                            className="flex items-center gap-2"
                                          >
                                            <span className="text-[11px] font-semibold text-slate-500 w-24 truncate">
                                              {key}
                                            </span>

                                            <input
                                              value={grup.link[key] || ''}
                                              onChange={(e) =>
                                                updateGroupBulanan(
                                                  c.href,
                                                  gIdx,
                                                  key,
                                                  e.target.value
                                                )
                                              }
                                              className="flex-1 border border-slate-300 px-2 py-1 rounded text-[11px] font-mono text-blue-600 bg-white"
                                            />
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })}

                              {shape === 'group-items' &&
                                links.map((grup: any, gIdx: number) => (
                                  <div
                                    key={gIdx}
                                    className="mb-3 bg-slate-50 rounded-lg border border-slate-200 p-3"
                                  >
                                    <div className="flex gap-2 mb-2">
                                      <input
                                        value={grup.kode || ''}
                                        onChange={(e) =>
                                          updateGroupName(
                                            c.href,
                                            gIdx,
                                            'kode',
                                            e.target.value
                                          )
                                        }
                                        className="w-16 border border-slate-300 px-2 py-1 rounded text-xs font-bold"
                                      />

                                      <input
                                        value={grup.judul || ''}
                                        onChange={(e) =>
                                          updateGroupName(
                                            c.href,
                                            gIdx,
                                            'judul',
                                            e.target.value
                                          )
                                        }
                                        className="flex-1 border border-slate-300 px-2 py-1 rounded text-xs font-semibold"
                                      />
                                    </div>

                                    <div className="space-y-1">
                                      {(grup.items || []).map(
                                        (item: any, itIdx: number) => (
                                          <div
                                            key={itIdx}
                                            className="flex gap-2 items-center"
                                          >
                                            <input
                                              value={item.no || ''}
                                              onChange={(e) =>
                                                updateGroupItem(
                                                  c.href,
                                                  gIdx,
                                                  itIdx,
                                                  'no',
                                                  e.target.value
                                                )
                                              }
                                              className="w-10 border border-slate-300 px-1 py-1 rounded text-[11px]"
                                            />

                                            <input
                                              value={item.nama || ''}
                                              onChange={(e) =>
                                                updateGroupItem(
                                                  c.href,
                                                  gIdx,
                                                  itIdx,
                                                  'nama',
                                                  e.target.value
                                                )
                                              }
                                              className="flex-1 border border-slate-300 px-2 py-1 rounded text-[11px]"
                                            />

                                            <input
                                              value={item.href || ''}
                                              onChange={(e) =>
                                                updateGroupItem(
                                                  c.href,
                                                  gIdx,
                                                  itIdx,
                                                  'href',
                                                  e.target.value
                                                )
                                              }
                                              className="flex-1 border border-slate-300 px-2 py-1 rounded text-[11px] font-mono text-blue-600"
                                            />
                                          </div>
                                        )
                                      )}
                                    </div>
                                  </div>
                                ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
