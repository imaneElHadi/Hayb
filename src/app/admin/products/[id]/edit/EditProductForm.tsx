// src/app/admin/products/[id]/edit/EditProductForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string | null;
  categoryId: string;
  sellerId: string;
  isActive: boolean;
  sellerEmail?: string | null;
  sellerName?: string | null;
};

export default function EditProductForm({ initial }: { initial: Product }) {
  const router = useRouter();
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [price, setPrice] = useState(initial.price);
  const [imageUrl, setImageUrl] = useState(initial.imageUrl || "");
  const [categoryId, setCategoryId] = useState(initial.categoryId);
  const [sellerId, setSellerId] = useState(initial.sellerId);
  const [isActive, setIsActive] = useState(initial.isActive);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await fetch(`/api/admin/products/${initial.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        description,
        price,
        imageUrl: imageUrl || null,
        categoryId,
        isActive,
        sellerId,
      }),
    });

    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j?.error || "Failed to update");
      return;
    }

    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border p-2 rounded"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price (e.g. 149.99)"
          className="border p-2 rounded"
        />
        <input
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          placeholder="Category ID"
          className="border p-2 rounded"
        />
        <input
          value={sellerId}
          onChange={(e) => setSellerId(e.target.value)}
          placeholder="Seller ID"
          className="border p-2 rounded"
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL"
          className="border p-2 rounded md:col-span-2"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border p-2 rounded md:col-span-2 min-h-[120px]"
        />
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active
      </label>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-2">
        <button className="border px-4 py-2 rounded">Save</button>
        <a href="/admin/products" className="px-4 py-2 rounded border">
          Cancel
        </a>
      </div>
    </form>
  );
}
