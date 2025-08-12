// import { Product } from "@/types";
// import ProductCard from "@/components/ProductCard";

// export default async function HomePage() {
//   const res = await fetch("http://localhost:3000/api/products", {
//     cache: "no-store",
//   });
//   const products: Product[] = await res.json();

//   return (
//     <main className="p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {products.map((product) => (
//         <ProductCard key={product.id} product={product} />
//       ))}
//     </main>
//   );
// }

// src/app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to My E-Commerce</h1>
      <p className="mb-8 text-lg text-gray-600 text-center max-w-md">
        Discover amazing products from trusted sellers.  
        Please log in or register to start shopping!
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition"
        >
          Register
        </Link>
      </div>
    </main>
  );
}
