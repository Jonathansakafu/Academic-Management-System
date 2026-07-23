import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

// Kila prefix ya path inaonyesha ni role gani inaruhusiwa kuingia
const ROLE_PREFIXES: Record<string, string> = {
  "/admin": "ADMIN",
  "/teacher": "TEACHER",
  "/student": "STUDENT",
  "/parent": "PARENT",
};

// Njia zinazoruhusiwa bila kuingia (login) kwanza
const PUBLIC_PATHS = ["/", "/login", "/register", "/guide"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;

  // Ruhusu ukurasa wa umma (home, login, register) na NextAuth API bila auth
  if (PUBLIC_PATHS.includes(pathname) || pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  if (!isLoggedIn) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // Angalia kama ana ruhusa ya kuingia kwenye eneo hili
  for (const prefix of Object.keys(ROLE_PREFIXES)) {
    if (pathname.startsWith(prefix) && role !== ROLE_PREFIXES[prefix]) {
      const loginUrl = new URL("/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
