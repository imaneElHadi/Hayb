// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function RegisterPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("buyer");
//   const [error, setError] = useState("");

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await fetch("/api/auth/register", {
//       method: "POST",
//       body: JSON.stringify({ email, password, role }),
//     });

//     if (res.ok) {
//       router.push("/login");
//     } else {
//       const data = await res.json();
//       setError(data.error || "Registration failed");
//     }
//   };

//   return (
//     <div className="p-6 max-w-sm mx-auto">
//       <h1 className="text-xl font-bold mb-4">Register</h1>
//       <form onSubmit={handleRegister} className="space-y-4">
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full border p-2"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border p-2"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <select
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//           className="w-full border p-2"
//         >
//           <option value="buyer">Buyer</option>
//           <option value="seller">Seller</option>
//         </select>
//         {error && <p className="text-red-500 text-sm">{error}</p>}
//         <button className="bg-black text-white px-4 py-2 w-full">Register</button>
//       </form>
//     </div>
//   );
// }


"use client";

import Link from "next/link";

export default function RegisterLandingPage() {
  return (
    <div className="p-6 max-w-sm mx-auto text-center">
      <h1 className="text-xl font-bold mb-4">Register As</h1>

      <div className="space-y-4">
        <Link
          href="/register/buyer"
          className="block bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          🧍 Register as Buyer
        </Link>

        <Link
          href="/register/seller"
          className="block bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          🏢 Register as Seller
        </Link>
      </div>
    </div>
  );
}
