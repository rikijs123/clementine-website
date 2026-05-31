import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "@workspace/db";
import { adminCredentialsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../lib/session";

const router = Router();

router.get("/admin/status", async (req, res) => {
  const existing = await db.select().from(adminCredentialsTable).limit(1);
  res.json({ setupDone: existing.length > 0 });
});

router.post("/admin/setup", async (req, res) => {
  const existing = await db.select().from(adminCredentialsTable).limit(1);
  if (existing.length > 0) {
    res.status(400).json({ error: "Konts jau ir izveidots" });
    return;
  }
  const { username, password } = req.body;
  if (!username || !password || password.length < 6) {
    res.status(400).json({ error: "Nepareizi dati. Parolei jābūt vismaz 6 simboliem." });
    return;
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const [admin] = await db.insert(adminCredentialsTable).values({ username, passwordHash, passwordChanged: false }).returning();
  req.session.adminId = admin.id;
  res.json({ ok: true });
});

router.post("/admin/login", async (req, res) => {
  const { username, password } = req.body;
  const [admin] = await db.select().from(adminCredentialsTable).where(eq(adminCredentialsTable.username, username));
  if (!admin) {
    res.status(401).json({ error: "Nepareizs lietotājvārds vai parole" });
    return;
  }
  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Nepareizs lietotājvārds vai parole" });
    return;
  }
  req.session.adminId = admin.id;
  res.json({ ok: true, passwordChanged: admin.passwordChanged });
});

router.post("/admin/logout", (req, res) => {
  req.session.destroy(() => {});
  res.json({ ok: true });
});

router.get("/admin/me", requireAdmin, async (req, res) => {
  const [admin] = await db.select({ id: adminCredentialsTable.id, username: adminCredentialsTable.username, passwordChanged: adminCredentialsTable.passwordChanged, passwordChangeCount: adminCredentialsTable.passwordChangeCount })
    .from(adminCredentialsTable).where(eq(adminCredentialsTable.id, req.session.adminId!));
  if (!admin) { res.status(401).json({ error: "Unauthorized" }); return; }
  res.json(admin);
});

router.post("/admin/change-password", requireAdmin, async (req, res) => {
  const [admin] = await db.select().from(adminCredentialsTable).where(eq(adminCredentialsTable.id, req.session.adminId!));
  if (!admin) { res.status(401).json({ error: "Unauthorized" }); return; }
  if ((admin.passwordChangeCount ?? 0) >= 2) {
    res.status(403).json({ error: "Paroli var nomainīt tikai divas reizes" });
    return;
  }
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 6) {
    res.status(400).json({ error: "Parolei jābūt vismaz 6 simboliem" });
    return;
  }
  const passwordHash = await bcrypt.hash(newPassword, 12);
  const newCount = (admin.passwordChangeCount ?? 0) + 1;
  await db.update(adminCredentialsTable)
    .set({ passwordHash, passwordChangeCount: newCount, passwordChanged: newCount >= 2 })
    .where(eq(adminCredentialsTable.id, admin.id));
  res.json({ ok: true, changesRemaining: 2 - newCount });
});

export default router;
