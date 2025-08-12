// import { Product } from "@/types";

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
//       <h2 className="text-xl font-bold mb-2">{product.name}</h2>
//       <p className="text-sm text-gray-500 mb-2">{product.description}</p>
//       <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
//     </div>
//   );
// }



import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border border-beige-300 rounded-xl p-4 bg-white hover:shadow-lg transition-all duration-300 group">
      {product.imageUrl && (
        <div className="relative overflow-hidden rounded-lg mb-4 h-48">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900/30 to-transparent" />
        </div>
      )}
      <h2 className="text-xl font-bold text-brown-800 mb-2">{product.name}</h2>
      <p className="text-sm text-brown-600 mb-3 line-clamp-2">{product.description}</p>
      <div className="flex justify-between items-center">
        <p className="text-lg font-semibold text-brown-700">${product.price.toFixed(2)}</p>
        <span className="text-xs bg-beige-200 text-brown-800 px-2 py-1 rounded-full">
          In Stock
        </span>
      </div>
    </div>
  );
}