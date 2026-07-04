import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const COOKIE_NAME = "admin_session";

// Create a signed token that proves the request came from the logged-in admin
export function createAdminToken() {
  return jwt.sign({ role: "admin" }, SECRET, { expiresIn: "7d" });
}

// Verify a token pulled from the cookie header. Returns true/false.
export function verifyAdminToken(token) {
  if (!token) return false;
  try {
    const payload = jwt.verify(token, SECRET);
    return payload?.role === "admin";
  } catch {
    return false;
  }
}

export function isAdminAuthed(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export { COOKIE_NAME };
