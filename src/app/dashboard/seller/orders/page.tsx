// src/app/dashboard/seller/orders/page.tsx
import { redirect } from "next/navigation";
import Link from "next/link";
import { and, eq, sql } from "drizzle-orm";

import { getUserFromCookie, getUserById } from "@/lib/auth";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema/orders";
import { users } from "@/db/schema/users";

export default async function SellerOrdersPage() {
  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  const user = await getUserById(userId);
  if (!user || user.role !== "seller") redirect("/unauthorized");

  // Orders that contain at least one item sold by this seller.
  const rows = await db
    .select({
      orderId: orders.id,
      createdAt: orders.createdAt,
      orderStatus: orders.status,
      buyerId: orders.buyerId,
      buyerName: users.name,
      // Sum only this seller's items (price is in cents)
      sellerSubtotal: sql<number>`SUM(${orderItems.price} * ${orderItems.quantity})`,
      itemCount: sql<number>`COUNT(${orderItems.id})`,
    })
    .from(orders)
    .innerJoin(orderItems, eq(orderItems.orderId, orders.id))
    .innerJoin(users, eq(users.id, orders.buyerId))
    .where(eq(orderItems.sellerId, user.id))
    .groupBy(orders.id, orders.createdAt, orders.status, orders.buyerId, users.name)
    .orderBy(sql`${orders.createdAt} DESC`);

  return (
    <div className="min-h-screen bg-beige-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-brown-800">Orders</h1>
            <p className="text-brown-600">
              {rows.length} order{rows.length !== 1 ? "s" : ""} with your items
            </p>
          </div>
          <Link
            href="/dashboard/seller"
            className="border border-brown-700 text-brown-700 px-6 py-2 rounded-lg hover:bg-beige-100 transition-colors"
          >
            ← Dashboard
          </Link>
        </div>

        {rows.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-beige-200 p-12 text-center">
            <h3 className="mt-1 text-brown-800 text-lg font-medium">No orders yet</h3>
            <p className="text-brown-600">When buyers include your products, they’ll show up here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rows.map((o) => (
              <Link
                key={o.orderId}
                href={`/dashboard/seller/orders/${o.orderId}`}
                className="block bg-white rounded-xl shadow-sm border border-beige-200 hover:shadow-md transition-all"
              >
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-brown-600">Order #{o.orderId}</div>
                    <div className="text-brown-800 font-semibold">
                      {Number(o.itemCount)} item{Number(o.itemCount) !== 1 ? "s" : ""} • {o.buyerName}
                    </div>
                    <div className="text-sm text-brown-600">
                      Placed {new Date(String(o.createdAt)).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-brown-800 font-bold">
                      ${(Number(o.sellerSubtotal) / 100).toFixed(2)}
                    </div>
                    <div className="text-xs uppercase tracking-wide text-brown-600">
                      {o.orderStatus}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
