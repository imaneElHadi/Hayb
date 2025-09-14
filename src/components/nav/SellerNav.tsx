// // src/components/nav/SellerNav.tsx
// import Link from "next/link";
// import LogoutButton from "@/components/logout-button";

// export default function SellerNav() {
//   const links = [
//     { href: "/dashboard/seller", label: "Dashboard" },
//     { href: "/dashboard/seller/products", label: "My Products" }, // adjust if needed
//     { href: "/dashboard/seller/orders", label: "My Orders" },     // adjust if needed
//   ];

//   return (
//     <header className="w-full border-b bg-white">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
//         <Link href="/" className="font-semibold text-lg">
//           Barber Shop
//         </Link>
//         <div className="flex items-center gap-3">
//           <nav className="flex flex-wrap gap-3">
//             {links.map((it) => (
//               <Link
//                 key={it.href}
//                 href={it.href}
//                 className="px-3 py-2 rounded hover:bg-gray-50 border"
//               >
//                 {it.label}
//               </Link>
//             ))}
//           </nav>
//           <LogoutButton />
//         </div>
//       </div>
//     </header>
//   );
// }



// src/components/nav/SellerNav.tsx
import Link from "next/link";
import LogoutButton from "@/components/logout-button";

export default function SellerNav() {
  const links = [
    { href: "/dashboard/seller", label: "Dashboard" },
    { href: "/dashboard/seller/products", label: "My Products" },
    { href: "/dashboard/seller/orders", label: "My Orders" },
  ];

  return (
    <header className="w-full border-b border-[#e8e1d4] bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold text-xl text-[#3a2615]">
          <span className="text-[#D4AF37]">☕</span> Barber Shop
        </Link>
        <div className="flex items-center gap-4">
          <nav className="flex flex-wrap gap-2">
            {links.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className="px-4 py-2 rounded-lg text-[#8B4513] hover:bg-[#f5e9cd] hover:text-[#6B3400] transition-colors duration-200 font-medium"
              >
                {it.label}
              </Link>
            ))}
          </nav>
          <div className="border-l border-[#e8e1d4] h-6 mx-2"></div>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}