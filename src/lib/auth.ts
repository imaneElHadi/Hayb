import { cookies } from "next/headers";

export async function getUserFromCookie() {
  const cookieStore = await cookies(); // ✅ await is required
  const session = cookieStore.get("session");

  return session?.value || null;
}

import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

export async function getUserById(userId: string) {
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
  });

  return user;
}
