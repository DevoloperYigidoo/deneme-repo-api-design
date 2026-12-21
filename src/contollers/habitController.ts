import { db } from "../db/connection.js";
import { Response } from "express";
import { habitShchema, entriesSchema, tagSchema, habitTagsSchema } from "../db/schemas.js";
import { AuthenticateRequest } from "../middleware/auth.js";
import { eq, desc, sql, and } from "drizzle-orm";


export const createHabit = async (req: AuthenticateRequest, res: Response) => {

    try {

        if (!req.user?.id) {
            throw new Error("sadasda")
        }

        const { name, description, frequency, targetCount, tagIds } = req.body
        console.log(req.body)
        const userId = req.user.id



        const result = await db.transaction(async (tx) => {
            const [newHabit] = await tx.insert(habitShchema).values({
                userId,
                name,
                description,
                frequency,
                targetCount
            }).returning()

            if (tagIds && tagIds.length > 0) {
                const habitTagsValue = tagIds.map((tagId: string) => ({
                    habitId: newHabit.id,
                    tagId
                }))
                await tx.insert(habitTagsSchema).values(habitTagsValue);
            }
            return newHabit

        })


        return res.status(201).json({
            message: "Habit created",
            habit: result
        })

    } catch (error) {
        console.log(error)
    }

}


export const getUserHabits = async (req: AuthenticateRequest, res: Response) => {


    try {

        const userId = req.user?.id
        if (!userId) throw new Error("adsas")

        const userhabits = await db.query.habitShchema.findMany({
            where: eq(habitShchema.userId, userId),
            with: {
                habitTags: {
                    with: {
                        tag: true
                    }
                }
            }
        })


        const habitsTags = userhabits.map((habit) => ({
            ...habit,
            tags: habit.habitTags.map(habit => habit.tag),
            habitTags: undefined
        }))

        res.status(200).json({
            habitsTags
        })



    } catch (error) {
        console.log(error)
    }


}


export const updateHabit = async (req: AuthenticateRequest, res: Response) => {

    try {

        const userId = req.user!.id;
        const habitId = req.params.id;
        const { name, description, frequency, targetCount, tagIds } = req.body

        const result = await db.transaction(async (tx) => {

            const [updatedHabit] = await db.update(habitShchema).set({
                name,
                frequency,
                description,
                targetCount,
                updatedAt: sql`now()`

            }).where(and(eq(habitShchema.id, String(habitId)), eq(habitShchema.userId, userId))).returning();


            if (!updatedHabit) {
                return res.status(401).end()
            }

            if(tagIds !== undefined) {

                await db.delete(habitTagsSchema).where(eq(habitTagsSchema.habitId , String(habitId)));


                if(tagIds.length > 0){

                    const habitTagsValue = tagIds.map((tagId:string) => ({
                        habitId,
                        tagId
                    }))

                    await db.insert(habitTagsSchema).values(habitTagsValue);

                }

            }

            return updatedHabit

        })


        res.status(200).json({
            result
        })





    } catch (error) {
        console.log(error);
        return;
    }


}