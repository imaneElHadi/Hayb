
// src/app/dashboard/buyer/orders/page.tsx
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema/orders";
import { getUserFromCookie } from "@/lib/auth";
import { eq, sql } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";

type Search = Promise<Record<string, string | undefined>>;

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const sp = await searchParams;
  const statusFilter =
    (sp.status as
      | "all"
      | "pending"
      | "confirmed"
      | "partially_confirmed"
      | "shipped"
      | "partially_shipped"
      | "delivered"
      | "cancelled") ?? "all";

  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  // Aggregate counts per shipment status across ALL items of each order (for this buyer)
  const myOrders = await db
    .select({
      id: orders.id,
      totalAmount: orders.totalAmount, // cents
      createdAt: orders.createdAt,

      itemCount: sql<number>`COALESCE(COUNT(${orderItems.id}), 0)`,
      pendingCount: sql<number>`COALESCE(SUM(CASE WHEN ${orderItems.shipmentStatus} = 'pending' THEN 1 ELSE 0 END), 0)`,
      confirmedCount: sql<number>`COALESCE(SUM(CASE WHEN ${orderItems.shipmentStatus} = 'confirmed' THEN 1 ELSE 0 END), 0)`,
      shippedCount: sql<number>`COALESCE(SUM(CASE WHEN ${orderItems.shipmentStatus} = 'shipped' THEN 1 ELSE 0 END), 0)`,
      deliveredCount: sql<number>`COALESCE(SUM(CASE WHEN ${orderItems.shipmentStatus} = 'delivered' THEN 1 ELSE 0 END), 0)`,
      cancelledCount: sql<number>`COALESCE(SUM(CASE WHEN ${orderItems.shipmentStatus} = 'cancelled' THEN 1 ELSE 0 END), 0)`,
    })
    .from(orders)
    .leftJoin(orderItems, eq(orderItems.orderId, orders.id))
    .where(eq(orders.buyerId, userId))
    .groupBy(orders.id, orders.totalAmount, orders.createdAt)
    .orderBy(sql`${orders.createdAt} DESC`);

  // Roll-up derived from counts
  const rollupStatusFromCounts = (o: {
    itemCount: number;
    pendingCount: number;
    confirmedCount: number;
    shippedCount: number;
    deliveredCount: number;
    cancelledCount: number;
  }) => {
    const total = Number(o.itemCount) || 0;
    if (total === 0) return "pending";

    if (o.deliveredCount === total) return "delivered";
    if (o.shippedCount === total) return "shipped";
    if (o.confirmedCount === total) return "confirmed";
    if (o.cancelledCount === total) return "cancelled";
    if (o.shippedCount > 0 || o.deliveredCount > 0) return "partially_shipped";
    if (o.confirmedCount > 0) return "partially_confirmed";
    return "pending";
  };

  // Attach rollup, then filter by it
  const withRollup = myOrders.map((o) => ({
    ...o,
    rollup: rollupStatusFromCounts(o),
  }));

  const filtered =
    statusFilter === "all"
      ? withRollup
      : withRollup.filter((o) => o.rollup === statusFilter);

  const moneyFromCents = (cents: unknown) =>
    (Number(cents) / 100).toFixed(2);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Orders</h1>
        <Link
          href="/dashboard/buyer"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Dashboard
        </Link>
      </div>

      {/* Filters */}
      <form className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          name="status"
          defaultValue={statusFilter}
          className="border rounded p-2 bg-white"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="partially_confirmed">Partially Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="partially_shipped">Partially Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <button
          type="submit"
          className="sm:col-span-2 bg-black text-white rounded px-4 py-2 hover:bg-gray-900 transition"
        >
          Apply filters
        </button>
      </form>

      {filtered.length === 0 ? (
        <p>No orders match this filter.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((o) => (
            <Link
              key={o.id}
              href={`/dashboard/buyer/orders/${o.id}`}
              className="block border rounded p-4 hover:bg-gray-50"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Order #{o.id.slice(0, 8)}</p>
                  <p className="text-sm text-gray-500">
                    Placed:{" "}
                    {o.createdAt
                      ? new Date(o.createdAt as unknown as string).toLocaleString()
                      : ""}
                  </p>
                  {/* removed the left-side "Items: ..." line to mirror seller list */}
                </div>
                <div className="text-right">
                  <p className="font-semibold">
                    ${moneyFromCents(o.totalAmount)}
                  </p>
                  <p className="uppercase text-sm text-gray-700">
                    {o.rollup.toUpperCase()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
