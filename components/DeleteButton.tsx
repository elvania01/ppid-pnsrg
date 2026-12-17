"use client";

import { FiTrash2 } from "react-icons/fi";

export default function DeleteButton({
  id,
  endpoint,
  label,
  onDeleted,
}: {
  id: string;
  endpoint: string; 
  label?: string;
  onDeleted?: () => void;
}) {
  const handleDelete = async () => {
    if (!confirm(`Hapus ${label ?? "item"} ini?`)) return;
    const res = await fetch(`${endpoint}/${id}`, { method: "DELETE" });
    if (res.ok) {
      onDeleted ? onDeleted() : window.location.reload();
    } else {
      alert("Gagal menghapus.");
    }
  };

  return (
    <button onClick={handleDelete} className="text-red-500 hover:text-red-700" aria-label="Hapus">
      <FiTrash2 />
    </button>
  );
}