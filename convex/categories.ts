import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
    handler: async (ctx) => {
        return await ctx.db.query("categories").collect();
    },
});

export const create = mutation({
    args: {
        name: v.string(),
        gstRate: v.number(),
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("categories", args);
    },
});

export const update = mutation({
    args: {
        id: v.id("categories"),
        name: v.string(),
        gstRate: v.number(),
    },
    handler: async (ctx, args) => {
        const { id, ...rest } = args;
        await ctx.db.patch(id, rest);
    },
});

export const remove = mutation({
    args: { id: v.id("categories") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});
