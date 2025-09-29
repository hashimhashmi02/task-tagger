import {z} from "zod";

export const TaskSchema = z.object({
    id: z.string(),
    title: z.string().min(1),
    notes: z.string().optional(),
    tags: z.array(z.string()).default([]),
    done: z.boolean().default(false),
    createdAt: z.number(),
});

export type Task =z.infer<typeof TaskSchema>;

export const FilterSchema = z.object({
    q: z.string().optional(),
    tag: z.string().optional(),
    showDone: z.boolean().default(true),
});

export type Filter = z.infer<typeof FilterSchema>;



