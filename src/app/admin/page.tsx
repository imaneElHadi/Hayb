// src/app/admin/page.tsx
import { getUserFromCookie, getUserById } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const userId = await getUserFromCookie();
  const user = userId ? await getUserById(userId) : null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <p>Welcome{user?.name ? `, ${user.name}` : ""}! You have admin access.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="border rounded-xl p-4">KPIs</div>
        <div className="border rounded-xl p-4">Latest Orders</div>
        <div className="border rounded-xl p-4">Pending Seller Approvals</div>
      </div>
    </div>
  );
}
