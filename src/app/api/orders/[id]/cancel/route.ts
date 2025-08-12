import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema/orders";
import { and, eq } from "drizzle-orm";
import { getUserFromCookie } from "@/lib/auth";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const userId = await getUserFromCookie();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Only allow the order's buyer to cancel, and only while pending
    const updated = await db
      .update(orders)
      .set({ status: "cancelled" })
      .where(and(eq(orders.id, id), eq(orders.buyerId, userId), eq(orders.status, "pending")))
      .returning({ id: orders.id });

    if (updated.length === 0) {
      return NextResponse.json(
        { error: "Order not found, not yours, or not pending" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
