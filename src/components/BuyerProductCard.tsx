"use client";

import { useRouter } from "next/navigation";

export default function BuyerProductCard({ product }: { product: any }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div
      className="border rounded-xl p-4 shadow hover:shadow-lg transition cursor-pointer"
      onClick={handleClick}
    >
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded mb-2"
        />
      )}
      <h2 className="text-xl font-bold mb-2">{product.name}</h2>
      <p className="text-sm text-gray-600 mb-1">Price: ${product.price}</p>
      <p className="text-sm text-gray-500">Sold by: {product.sellerName}</p>
    </div>
  );
}
