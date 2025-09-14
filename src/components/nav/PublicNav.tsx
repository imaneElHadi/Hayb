// // src/components/nav/PublicNav.tsx
// import Link from "next/link";

// export default function PublicNav() {
//   const links = [
//     { href: "/", label: "Home" },
//     { href: "/products", label: "Products" },
//     { href: "/companies", label: "Companies" },
//     { href: "/categories", label: "Categories" },
//     { href: "/contact", label: "Contact us" },
//     { href: "/login", label: "Login" },
//   ];

//   return (
//     <header className="w-full border-b bg-white">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
//         <Link href="/" className="font-semibold text-lg">
//           Barber Shop
//         </Link>
//         <nav className="flex flex-wrap gap-3">
//           {links.map((it) => (
//             <Link
//               key={it.href}
//               href={it.href}
//               className="px-3 py-2 rounded hover:bg-gray-50 border"
//             >
//               {it.label}
//             </Link>
//           ))}
//         </nav>
//       </div>
//     </header>
//   );
// }




// src/components/nav/PublicNav.tsx
import Link from "next/link";

export default function PublicNav() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/brands", label: "Companies" },
    { href: "/categories", label: "Categories" },
    { href: "/contact", label: "Contact us" },
    { href: "/login", label: "Login" },
  ];

  return (
    <header className="w-full border-b border-[#e8e1d4] bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold text-xl text-[#3a2615]">
          <span className="text-[#D4AF37]"></span> Hayb
        </Link>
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
      </div>
    </header>
  );
}