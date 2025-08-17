import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
    handler: async (ctx) => {
        return await ctx.db.query("groups").collect()
    }
})

export const getGroup = mutation({
    args: { id: v.id("groups") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.id)
    }
})

export const create = mutation({
    args: {
        description: v.string(),
        icon_url: v.string(),
        name: v.string()
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("groups", args)
    }
})