// import { NextRequest, NextResponse } from "next/server";
// import { db } from "@/db";
// import { users, buyers, sellers } from "@/db/schema/users";
// import { eq } from "drizzle-orm";
// import bcrypt from "bcrypt";
// import type { InferSelectModel } from "drizzle-orm";

// // POST /api/auth/register
// export async function POST(req: NextRequest) {
//   const { email, password, role } = await req.json();

//   if (!email || !password || !role) {
//     return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//   }

//   // Check if user already exists
//   const existingUser = await db.query.users.findFirst({
//     where: eq(users.email, email),
//   });

//   if (existingUser) {
//     return NextResponse.json({ error: "User already exists" }, { status: 400 });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const insertedUser = await db
//     .insert(users)
//     .values({
//       email,
//       password: hashedPassword,
//       role,
//       profile_image_url: "",
//       is_blocked: false,
//       is_admin: false,
//       created_at: new Date(),
//       deleted_at: null,
//     })
//     .returning();

//   const user: InferSelectModel<typeof users> = insertedUser[0]!;

//   if (role === "buyer") {
//     await db.insert(buyers).values({
//        userId: user.id,
//       name: "",
//       phone: "",
//     });
//   } else if (role === "seller") {
//     await db.insert(sellers).values({
//   userId: user.id,
//   name: "",
//   phone: "",
//   companyName: "",
//   address: "",
//   isApproved: false,
// });

//   }

//   return NextResponse.json({ success: true, userId: user.id });
// }
import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, buyers, sellers } from "@/db/schema/users";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const {
      email,
      password,
      role,
      name,
      phone,
      profile_image_url,
      company_name,
      address
    } = await req.json();

    // ✅ Validate required fields
    if (!email || !password || !role || !name || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Insert into users
    const [insertedUser] = await db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        name,
        phone,
        role,
        profile_image_url: profile_image_url || null,
        is_blocked: false,
        is_admin: false,
        created_at: new Date(),
      })
      .returning({ id: users.id });

    // ✅ Insert into role-specific tables
    if (role === "seller") {
      if (!company_name || !address) {
        return NextResponse.json(
          { error: "Company name and address required for sellers" },
          { status: 400 }
        );
      }
      await db.insert(sellers).values({
        userId: insertedUser.id,
        companyName: company_name,
        address,
        isApproved: false,
      });
    } else if (role === "buyer") {
      await db.insert(buyers).values({
        userId: insertedUser.id,
      });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server error during registration" },
      { status: 500 }
    );
  }
}
