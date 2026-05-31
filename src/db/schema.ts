import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core"

export const usersAuthTable = pgTable("usersAuth", {
    id: uuid('id').primaryKey().defaultRandom(),

    firstName: varchar('first_name', {length: 45}).notNull(),
    lastName: varchar('last_name', {length: 45}),
    email: varchar('email', {length: 322}).notNull().unique(),
    
    password: varchar('password', {length: 66}),
    salt: text('salt'),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').$onUpdate(()=> new Date())
})