import "server-only";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const name = "portfolio-session";
function secret() {
  const value = process.env.SESSION_SECRET;
  return value && value.length >= 32 ? new TextEncoder().encode(value) : null;
}
export async function authorized() {
  const key = secret();
  const token = (await cookies()).get(name)?.value;
  if (!key || !token || !process.env.ADMIN_EMAIL) return false;
  try {
    await jwtVerify(token, key, {
      algorithms: ["HS256"],
      subject: process.env.ADMIN_EMAIL,
      requiredClaims: ["exp"],
    });
    return true;
  } catch {
    return false;
  }
}
export async function authenticate(data: FormData) {
  const email = process.env.ADMIN_EMAIL;
  const password = data.get("password");
  const key = secret();
  const hash = process.env.ADMIN_PASSWORD_HASH || "";
  if (
    !key ||
    !email ||
    typeof password !== "string" ||
    password.length > 512 ||
    !/^\w{32}:[a-f0-9]{128}$/.test(hash)
  )
    return false;
  const [salt, expected] = hash.split(":");
  const actual = (await promisify(scrypt)(password, salt, 64)) as Buffer;
  if (
    !timingSafeEqual(actual, Buffer.from(expected, "hex")) ||
    data.get("email") !== email
  )
    return false;
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setExpirationTime("8h")
    .sign(key);
  (await cookies()).set(name, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 28800,
  });
  return true;
}
export async function clearSession() {
  (await cookies()).set(name, "", { path: "/admin", maxAge: 0 });
}
