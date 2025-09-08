// src/app/admin/layout.tsx
import type { ReactNode } from "react";
import { getUserFromCookie, getUserById } from "@/lib/auth";
import Link from "next/link";

export const dynamic = "force-dynamic"; // avoid edge caching of auth UI

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const userId = await getUserFromCookie();
  if (!userId) return null; // middleware should have redirected already

  const user = await getUserById(userId);
  if (!user?.is_admin) return null; // double-check

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r p-4 space-y-3">
        <div className="font-semibold text-lg">Admin</div>
        <nav className="flex flex-col gap-2">
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/users">Users</Link>
          <Link href="/admin/sellers">Sellers</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
