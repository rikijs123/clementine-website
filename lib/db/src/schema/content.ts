import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const testimonialsTable = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  authorName: text("author_name").notNull(),
  text: text("text").notNull(),
  rating: serial("rating"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const businessInfoTable = pgTable("business_info", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const openingHoursTable = pgTable("opening_hours", {
  id: serial("id").primaryKey(),
  dayLv: text("day_lv").notNull(),
  hours: text("hours").notNull(),
  sortOrder: serial("sort_order"),
});

export const insertTestimonialSchema = createInsertSchema(testimonialsTable).omit({ id: true, createdAt: true });
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonialsTable.$inferSelect;

export const insertBusinessInfoSchema = createInsertSchema(businessInfoTable).omit({ id: true, updatedAt: true });
export type InsertBusinessInfo = z.infer<typeof insertBusinessInfoSchema>;
export type BusinessInfo = typeof businessInfoTable.$inferSelect;

export const insertOpeningHoursSchema = createInsertSchema(openingHoursTable).omit({ id: true, sortOrder: true });
export type InsertOpeningHours = z.infer<typeof insertOpeningHoursSchema>;
export type OpeningHours = typeof openingHoursTable.$inferSelect;
