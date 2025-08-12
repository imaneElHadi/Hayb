import { db } from "@/db";
import { cartItems } from "@/db/schema/cart";
import { products } from "@/db/schema/products";
import { eq } from "drizzle-orm";
import { getUserFromCookie, getUserById } from "@/lib/auth";
import { redirect } from "next/navigation";
import CartItemRow from "@/components/CartItemRow";
import Link from "next/link";
import CheckoutButton from "@/components/CheckoutButton";

export default async function BuyerCartPage() {
  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  const user = await getUserById(userId);
  if (!user || user.role !== "buyer") redirect("/unauthorized");

  // Fetch cart items + product info
  const rows = await db
    .select({
      cartId: cartItems.id,
      productId: products.id,
      quantity: cartItems.quantity,
      name: products.name,
      price: products.price,
      imageUrl: products.imageUrl,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, user.id));

  const lineItems = rows.map((r) => {
    const priceNum = parseFloat(String(r.price)); // price may be decimal/strings
    return { ...r, priceNum, lineTotal: priceNum * r.quantity };
  });

  const total = lineItems.reduce((sum, i) => sum + i.lineTotal, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <Link
          href="/dashboard/buyer"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Continue shopping
        </Link>
      </div>

      {lineItems.length === 0 ? (
        <div className="border rounded p-6 text-center text-gray-600">
          Your cart is empty.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {lineItems.map((item) => (
              <CartItemRow key={item.cartId} item={item} />
            ))}
          </div>

          {/* Summary */}
          <div className="border rounded-lg p-4 h-fit">
            <h2 className="text-lg font-semibold mb-3">Order Summary</h2>
            <div className="flex justify-between py-2 border-t">
              <span>Total</span>
              <span className="font-bold">${total.toFixed(2)}</span>
            </div>

            {/* Only keep the interactive button */}
            <CheckoutButton disabled={lineItems.length === 0} />
          </div>
        </div>
      )}
    </div>
  );
}
