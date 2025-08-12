import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema/products";
import { getUserFromCookie, getUserById } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json();

  console.log("📥 Incoming data:", body); // Debugging

  const { name, description, imageUrl, categoryId, price } = body;

  const userId = await getUserFromCookie();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await getUserById(userId);
  if (!user || user.role !== "seller") {
    return NextResponse.json({ error: "Forbidden: Not a seller" }, { status: 403 });
  }

  // Debug which fields are missing
  const missingFields = [];
  if (!name) missingFields.push("name");
  if (!description) missingFields.push("description");
  if (!price) missingFields.push("price");
  if (!categoryId) missingFields.push("categoryId");

  if (missingFields.length > 0) {
    console.warn("❌ Missing fields:", missingFields);
    return NextResponse.json(
      { error: `Missing required fields: ${missingFields.join(", ")}` },
      { status: 400 }
    );
  }

  await db.insert(products).values({
    name,
    description,
    price,
    imageUrl,
    categoryId,
    sellerId: user.id, // ✅ Securely injected
    isActive: true,
    createdAt: new Date(),
  });

  return NextResponse.json({ success: true });
}
