import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  images: defineTable({ name: v.string(), storageId: v.id("_storage") }).index("by_name", ["name"]),
});
