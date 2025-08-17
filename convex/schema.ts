import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

const Groups = {
    description: v.string(),
    icon_url: v.string(),
    name: v.string()
}

const Messages = {
    group_id: v.id("groups"),
    content: v.string(),
    user: v.string(),
    file: v.optional(v.string())
}

export default defineSchema({
    groups: defineTable(Groups),
    messages: defineTable(Messages)

})