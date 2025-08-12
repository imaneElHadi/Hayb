// src/lib/externalAuth.ts

export async function validateExternalAccount(email: string, password: string): Promise<boolean> {
  // Fake call to external system (replace with real API later)
  // Right now this accepts ONLY a dummy test user
  return email === "test@example.com" && password === "test1234";
}
