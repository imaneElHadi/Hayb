// src/app/dashboard/buyer/orders/page.tsx
import { db } from "@/db";
import { orders } from "@/db/schema/orders";
import { getUserFromCookie } from "@/lib/auth";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function OrdersPage() {
  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  const myOrders = await db
    .select({
      id: orders.id,
      totalAmount: orders.totalAmount, // cents
      status: orders.status,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(eq(orders.buyerId, userId));

  // Convert cents -> dollars for display
  const moneyFromCents = (cents: unknown) =>
    (Number(cents) / 100).toFixed(2);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>

      {myOrders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <div className="space-y-3">
          {myOrders.map((o) => (
            <Link
              key={o.id}
              href={`/dashboard/buyer/orders/${o.id}`}
              className="block border rounded p-4 hover:bg-gray-50"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Order #{o.id.slice(0, 8)}</p>
                  <p className="text-sm text-gray-500">
                    Placed: {o.createdAt ? new Date(o.createdAt).toISOString() : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${moneyFromCents(o.totalAmount)}</p>
                  <p className="uppercase text-sm">{o.status}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
