// src/app/dashboard/seller/orders/[id]/page.tsx
import { getUserFromCookie, getUserById } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { orders } from "@/db/schema/orders";
import { orderItems } from "@/db/schema/orders"; // adjust if needed
import { users } from "@/db/schema/users";
import { products } from "@/db/schema/products";
import { and, eq, sql } from "drizzle-orm";
import Link from "next/link";

export default async function SellerOrderDetailPage({ params }: { params: { id: string } }) {
  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  const user = await getUserById(userId);
  if (!user || user.role !== "seller") redirect("/unauthorized");

  // Verify the order contains at least one of this seller's items
  const orderRow = await db
    .select({
      id: orders.id,
      createdAt: orders.createdAt,
      status: orders.status,
      buyerId: orders.buyerId,
      buyerName: users.name,
      buyerEmail: users.email,
    })
    .from(orders)
    .innerJoin(users, eq(users.id, orders.buyerId))
    .where(eq(orders.id, params.id))
    .limit(1);

  if (orderRow.length === 0) {
    redirect("/dashboard/seller/orders");
  }

  const items = await db
    .select({
      orderItemId: orderItems.id,
      productId: orderItems.productId,
      productName: orderItems.productName, // snapshot
      productImage: orderItems.productImage, // snapshot
      quantity: orderItems.quantity,
      price: orderItems.price,
      liveName: products.name, // in case you want to show current name too
      liveImage: products.imageUrl,
    })
    .from(orderItems)
    .leftJoin(products, eq(products.id, orderItems.productId))
    .where(and(eq(orderItems.orderId, params.id), eq(orderItems.sellerId, user.id)));

  if (items.length === 0) {
    // Order exists but not for this seller
    redirect("/dashboard/seller/orders");
  }

  const subtotal = items.reduce((sum, it) => sum + Number(it.price) * Number(it.quantity), 0);

  return (
    <div className="min-h-screen bg-beige-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brown-800">Order #{orderRow[0].id}</h1>
            <p className="text-brown-600">
              Buyer: {orderRow[0].buyerName} • {orderRow[0].buyerEmail}
            </p>
            <p className="text-brown-600">
              Placed {new Date(orderRow[0].createdAt as unknown as string).toLocaleString()}
            </p>
          </div>
          <Link
            href="/dashboard/seller/orders"
            className="border border-brown-700 text-brown-700 px-6 py-2 rounded-lg hover:bg-beige-100 transition-colors"
          >
            ← Back to Orders
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-beige-200 overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-beige-100">
              <tr>
                <th className="text-left p-3 text-brown-700">Item</th>
                <th className="text-left p-3 text-brown-700">Qty</th>
                <th className="text-left p-3 text-brown-700">Price</th>
                <th className="text-left p-3 text-brown-700">Line Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => {
                const name = it.productName ?? it.liveName ?? "Product";
                const img = it.productImage ?? it.liveImage ?? "";
                const line = Number(it.price) * Number(it.quantity);
                return (
                  <tr key={it.orderItemId} className="border-t border-beige-200">
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        {img ? <img src={img} alt={name} className="w-14 h-14 rounded object-cover" /> : null}
                        <span className="text-brown-800 font-medium">{name}</span>
                      </div>
                    </td>
                    <td className="p-3">{it.quantity}</td>
                    <td className="p-3">${(Number(it.price) / 100).toFixed(2)}</td>
                    <td className="p-3 font-semibold">${(line / 100).toFixed(2)}</td>
                  </tr>
                );
              })}
              <tr className="border-t border-beige-200 bg-beige-50">
                <td className="p-3 font-semibold" colSpan={3}>Subtotal (your items)</td>
                <td className="p-3 font-bold">${(subtotal / 100).toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Shipment actions will be added once we add per-item shipment fields */}
      </div>
    </div>
  );
}
