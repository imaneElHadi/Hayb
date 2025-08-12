import { inArray, eq, ilike, and, gte, lte } from "drizzle-orm";
import { getUserFromCookie, getUserById } from "@/lib/auth";
import { db } from "@/db";
import { products } from "@/db/schema/products";
import { users } from "@/db/schema/users";
import { categories } from "@/db/schema/categories";
import BuyerProductCard from "@/components/BuyerProductCard";
import { LogoutButton } from "@/components/LogoutButton";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function BuyerDashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams; 
  const search   = sp.search   ?? "";
  const category = sp.category ?? "";
  const seller   = sp.seller   ?? "";
  const minPrice = sp.minPrice ?? "";
  const maxPrice = sp.maxPrice ?? "";

  const userId = await getUserFromCookie();
  if (!userId) redirect("/unauthorized");

  const user = await getUserById(userId);
  if (!user || user.role !== "buyer") redirect("/unauthorized");

  const buyerName = user.name || "Buyer";

  const where = [];
  if (search) where.push(ilike(products.name, `%${search}%`));
  if (category) where.push(eq(products.categoryId, category));
  if (seller) where.push(eq(products.sellerId, seller));
  if (minPrice) where.push(gte(products.price, minPrice));
  if (maxPrice) where.push(lte(products.price, maxPrice));

  const rawProducts = await db
    .select({
      id: products.id,
      name: products.name,
      price: products.price,
      imageUrl: products.imageUrl,
      sellerId: products.sellerId,
    })
    .from(products)
    .where(where.length ? and(...where) : undefined);

  const sellerIds = [...new Set(rawProducts.map((p) => p.sellerId))];
  const sellerUsers = sellerIds.length
    ? await db
        .select({ id: users.id, name: users.name })
        .from(users)
        .where(inArray(users.id, sellerIds))
    : [];

  const productsWithSellers = rawProducts.map((p) => ({
    ...p,
    sellerName:
      sellerUsers.find((s) => s.id === p.sellerId)?.name || "Unknown Seller",
  }));

  const allSellers = await db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(eq(users.role, "seller"));

  const allCategories = await db.select().from(categories);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Hi {buyerName}, welcome back 👋
        </h1>

        <div className="flex gap-3">
          <Link
            href="/dashboard/buyer/cart"
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            🛒 My Cart
          </Link>
          <Link
            href="/dashboard/buyer/orders"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            📦 My Orders
          </Link>
          <LogoutButton />
        </div>
      </div>

      {/* Filters */}
      <form className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          name="search"
          placeholder="Search products..."
          defaultValue={search}
          className="border p-2 rounded"
        />
        <select
          name="category"
          defaultValue={category}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {allCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          name="seller"
          defaultValue={seller}
          className="border p-2 rounded"
        >
          <option value="">All Sellers</option>
          {allSellers.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            defaultValue={minPrice}
            className="border p-2 w-full rounded"
          />
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            defaultValue={maxPrice}
            className="border p-2 w-full rounded"
          />
        </div>
        <button
          type="submit"
          className="col-span-full bg-black text-white py-2 rounded mt-2"
        >
          Apply Filters
        </button>
      </form>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productsWithSellers.map((product) => (
          <BuyerProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
