import { db } from "../../src/db/connection"
import { entriesSchema, userSchema, habitShchema, habitTagsSchema, tagSchema } from "../../src/db/schemas"
import { sql } from "drizzle-orm"
import { execSync } from "child_process"

export default async function setup() {

    console.log('🗄️ Setting up test database...')


    try {

        await db.execute(sql`DROP TABLE IF EXISTS ${entriesSchema} CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS ${habitShchema} CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS ${userSchema} CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS ${tagSchema} CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS ${habitTagsSchema} CASCADE`)

        console.log('🚀 Pushing schema using drizzle-kit...')

        execSync(
            `npx drizzle-kit push --url="${process.env.DATABASE_URL}" --schema="./src/db/schemas.ts" --dialect="postgresql"`,
            {
                stdio: "inherit",
                cwd: process.cwd(),
                
            }
        )

        console.log('✅ Test database setup complete')

    } catch (error) {
        console.error('❌ Failed to setup test database:', error)
        throw error
    }

    return async () => {
        console.log('🧹 Tearing down test database...')
        try {

            await db.execute(sql`DROP TABLE IF EXISTS ${entriesSchema} CASCADE`)
            await db.execute(sql`DROP TABLE IF EXISTS ${habitShchema} CASCADE`)
            await db.execute(sql`DROP TABLE IF EXISTS ${userSchema} CASCADE`)
            await db.execute(sql`DROP TABLE IF EXISTS ${tagSchema} CASCADE`)
            await db.execute(sql`DROP TABLE IF EXISTS ${habitTagsSchema} CASCADE`)

            process.exit(0)
        } catch (error) {

            console.error('❌ Failed to teardown test database:', error)

        }

    }


}