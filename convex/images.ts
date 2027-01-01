import { v } from "convex/values";
import { internalMutation, internalQuery } from "./_generated/server";

// All internal: only someone holding the deploy key can call these, never a visitor to the site.

export const uploadUrl = internalMutation({
  args: {},
  handler: (ctx) => ctx.storage.generateUploadUrl(),
});

export const save = internalMutation({
  args: { name: v.string(), storageId: v.id("_storage") },
  handler: async (ctx, { name, storageId }) => {
    const old = await ctx.db.query("images").withIndex("by_name", (q) => q.eq("name", name)).unique();
    if (old) {
      await ctx.storage.delete(old.storageId);
      await ctx.db.patch(old._id, { storageId });
    } else await ctx.db.insert("images", { name, storageId });
  },
});

export const urls = internalQuery({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("images").collect();
    return Object.fromEntries(await Promise.all(rows.map(async (r) => [r.name, await ctx.storage.getUrl(r.storageId)])));
  },
});
