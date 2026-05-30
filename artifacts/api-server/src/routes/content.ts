import { Router } from "express";
import { db } from "@workspace/db";
import { menuItemsTable, galleryImagesTable, testimonialsTable, businessInfoTable, openingHoursTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAdmin } from "../lib/session";

const router = Router();

// ─── MENU ITEMS ───────────────────────────────────────────────────────────────
router.get("/menu-items", async (_req, res) => {
  const items = await db.select().from(menuItemsTable).where(eq(menuItemsTable.active, true)).orderBy(asc(menuItemsTable.sortOrder));
  res.json(items);
});

router.get("/menu-items/all", requireAdmin, async (_req, res) => {
  const items = await db.select().from(menuItemsTable).orderBy(asc(menuItemsTable.sortOrder));
  res.json(items);
});

router.post("/menu-items", requireAdmin, async (req, res) => {
  const { category, name, description, price, imageUrl, active } = req.body;
  const [item] = await db.insert(menuItemsTable).values({ category, name, description: description || "", price: String(price), imageUrl, active: active ?? true }).returning();
  res.json(item);
});

router.put("/menu-items/:id", requireAdmin, async (req, res) => {
  const { category, name, description, price, imageUrl, active } = req.body;
  const [item] = await db.update(menuItemsTable).set({ category, name, description: description || "", price: String(price), imageUrl, active }).where(eq(menuItemsTable.id, Number(req.params.id))).returning();
  res.json(item);
});

router.delete("/menu-items/:id", requireAdmin, async (req, res) => {
  await db.delete(menuItemsTable).where(eq(menuItemsTable.id, Number(req.params.id)));
  res.json({ ok: true });
});

// ─── GALLERY ──────────────────────────────────────────────────────────────────
router.get("/gallery", async (_req, res) => {
  const images = await db.select().from(galleryImagesTable).orderBy(asc(galleryImagesTable.sortOrder));
  res.json(images);
});

router.post("/gallery", requireAdmin, async (req, res) => {
  const { imageUrl, caption } = req.body;
  const [image] = await db.insert(galleryImagesTable).values({ imageUrl, caption: caption || "" }).returning();
  res.json(image);
});

router.put("/gallery/:id", requireAdmin, async (req, res) => {
  const { caption } = req.body;
  const [image] = await db.update(galleryImagesTable).set({ caption: caption || "" }).where(eq(galleryImagesTable.id, Number(req.params.id))).returning();
  res.json(image);
});

router.delete("/gallery/:id", requireAdmin, async (req, res) => {
  await db.delete(galleryImagesTable).where(eq(galleryImagesTable.id, Number(req.params.id)));
  res.json({ ok: true });
});

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
router.get("/testimonials", async (_req, res) => {
  const items = await db.select().from(testimonialsTable).orderBy(asc(testimonialsTable.id));
  res.json(items);
});

router.post("/testimonials", requireAdmin, async (req, res) => {
  const { authorName, text, rating } = req.body;
  const [item] = await db.insert(testimonialsTable).values({ authorName, text, rating: rating ?? 5 }).returning();
  res.json(item);
});

router.put("/testimonials/:id", requireAdmin, async (req, res) => {
  const { authorName, text, rating } = req.body;
  const [item] = await db.update(testimonialsTable).set({ authorName, text, rating }).where(eq(testimonialsTable.id, Number(req.params.id))).returning();
  res.json(item);
});

router.delete("/testimonials/:id", requireAdmin, async (req, res) => {
  await db.delete(testimonialsTable).where(eq(testimonialsTable.id, Number(req.params.id)));
  res.json({ ok: true });
});

// ─── BUSINESS INFO ────────────────────────────────────────────────────────────
router.get("/business-info", async (_req, res) => {
  const rows = await db.select().from(businessInfoTable);
  const info: Record<string, string> = {};
  rows.forEach(r => { info[r.key] = r.value; });
  res.json(info);
});

router.put("/business-info", requireAdmin, async (req, res) => {
  const updates: Record<string, string> = req.body;
  for (const [key, value] of Object.entries(updates)) {
    const existing = await db.select().from(businessInfoTable).where(eq(businessInfoTable.key, key)).limit(1);
    if (existing.length > 0) {
      await db.update(businessInfoTable).set({ value: String(value) }).where(eq(businessInfoTable.key, key));
    } else {
      await db.insert(businessInfoTable).values({ key, value: String(value) });
    }
  }
  res.json({ ok: true });
});

// ─── OPENING HOURS ────────────────────────────────────────────────────────────
router.get("/opening-hours", async (_req, res) => {
  const rows = await db.select().from(openingHoursTable).orderBy(asc(openingHoursTable.sortOrder));
  res.json(rows);
});

router.put("/opening-hours", requireAdmin, async (req, res) => {
  const hours: Array<{ dayLv: string; hours: string }> = req.body;
  await db.delete(openingHoursTable);
  if (hours.length > 0) {
    await db.insert(openingHoursTable).values(hours);
  }
  res.json({ ok: true });
});

export default router;
