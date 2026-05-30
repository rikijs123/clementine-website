import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { db } from "@workspace/db";
import { adminSessionsTable } from "@workspace/db";
import { eq, lt } from "drizzle-orm";
import { randomUUID } from "crypto";
import type { Request, Response, NextFunction } from "express";

const PgSession = connectPgSimple(session);

export function createSessionMiddleware() {
  return session({
    store: new PgSession({
      conString: process.env.DATABASE_URL,
      tableName: "pg_sessions",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET || "clementine-secret-fallback",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "lax",
    },
  });
}

declare module "express-session" {
  interface SessionData {
    adminId: number;
  }
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.session?.adminId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}
