import { db } from "@/db";
import { products } from "@/db/schema/products";
import { categories } from "@/db/schema/categories";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton"; // ✅ NEW

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await db
    .select({
      id: products.id,
      name: products.name,
      description: products.description,
      price: products.price,
      imageUrl: products.imageUrl,
      categoryId: products.categoryId,
      sellerId: products.sellerId,
    })
    .from(products)
    .where(eq(products.id, id))
    .then((res) => res[0]);

  if (!product) notFound();

  const sellerUser = await db
    .select({ id: users.id, name: users.name, profileImage: users.profile_image_url })
    .from(users)
    .where(eq(users.id, product.sellerId))
    .then((r) => r[0]);

  const category = await db
    .select({ id: categories.id, name: categories.name })
    .from(categories)
    .where(eq(categories.id, product.categoryId))
    .then((r) => r[0]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link
        href="/dashboard/buyer"
        className="inline-block mb-4 text-sm text-blue-600 hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-64 object-cover"
          />
        )}

        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
            <span className="font-semibold text-green-700 text-lg">
              💰 ${product.price}
            </span>
            <span>
              📦 Category: <b>{category?.name || "Uncategorized"}</b>
            </span>
            <span>
              👤 Seller: <b>{sellerUser?.name || "Unknown"}</b>
            </span>
          </div>

          {product.description && (
            <div>
              <h2 className="text-lg font-semibold mb-1 text-gray-800">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          )}
          
                    {/* ✅ Add to cart button */}
                    <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
