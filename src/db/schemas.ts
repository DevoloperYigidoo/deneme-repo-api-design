import {
    pgTable,
    text,
    uuid,
    integer,
    varchar,
    timestamp,
    boolean,
} from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"
import {createInsertSchema , createSelectSchema} from "drizzle-zod"
 
export const userSchema = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    firstName: varchar('first_name', { length: 50 }).notNull(),
    lastName: varchar('last_name', { length: 50 }).notNull(),
    username: varchar('username', { length: 120 }).notNull().unique(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at'),
})

export const habitShchema = pgTable('habits', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => userSchema.id, { onDelete: 'cascade' }).notNull(),
    name: varchar('name', { length: 50 }).notNull(),
    description: text('description'),
    frequency: varchar('frequency', { length: 20 }).notNull(),
    isActive: boolean('is_active').notNull().default(true),
    targetCount: integer('target_count').default(1),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at'),
})

export const entriesSchema = pgTable('entries', {
    id: uuid('id').primaryKey().defaultRandom(),
    habitId: uuid('habit_id').references(() => habitShchema.id, { onDelete: 'cascade' }).notNull(),
    note: text('note'),
    completionAt: timestamp('completion_at').defaultNow(),

    createdAt: timestamp('created_at').defaultNow(),

})

export const tagSchema = pgTable('tags', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 50 }).notNull().unique(),
    color: varchar('color', { length: 10 }).default('#000000'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at'),
})

export const habitTagsSchema = pgTable('habitTags', {
    id: uuid('id').primaryKey().defaultRandom(),
    habitId: uuid('habit_id').references(() => habitShchema.id, { onDelete: 'cascade' }).notNull(),
    tagId: uuid('tag_id').references(() => tagSchema.id, { onDelete: 'cascade' }).notNull(),
    createdAt: timestamp('created_at').defaultNow(),

})


//relations

export const userRelations = relations(userSchema , ({many}) => ({
    habits : many(habitShchema)
}))

export const habitRelations = relations(habitShchema , ({one,many}) => ({
    user: one(userSchema , {
        fields : [habitShchema.userId],
        references : [userSchema.id]
    }),

    entries : many(entriesSchema),
    habitTags : many(habitTagsSchema)
        
}))

export const entriesRelations =  relations(entriesSchema , ({one}) => ({
    habit : one(habitShchema , {
        fields:[entriesSchema.habitId],
        references : [habitShchema.id],
    })
}))


export const tagRelations = relations(tagSchema , ({many}) => ({

    habitTags : many(habitTagsSchema)

}))

export const habitTagsRelations = relations(habitTagsSchema , ({one}) => ({
    habit : one(habitShchema , {
        fields : [habitTagsSchema.habitId],
        references : [habitShchema.id]
    }),

    tag : one(tagSchema , {
        fields : [habitTagsSchema.tagId],
        references : [tagSchema.id]
    })
}))


export type User = typeof userSchema.$inferSelect
export type NewUser = typeof userSchema.$inferInsert
export type Habit = typeof habitShchema.$inferSelect
export type NewHabit = typeof habitShchema.$inferInsert
export type Entry = typeof entriesSchema.$inferSelect
export type Tag = typeof tagSchema.$inferSelect
export type HabitTag = typeof habitTagsSchema.$inferSelect


export const insertUserSchema = createInsertSchema(userSchema);
export const selectUserSchema = createSelectSchema(userSchema)