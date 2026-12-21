import { db } from "../../src/db/connection";
import { userSchema,habitShchema, NewUser, NewHabit, entriesSchema, habitTagsSchema } from "../../src/db/schemas";
import {hashPassword} from "../../src/utils/hashPassword"
import {generateToken} from "../../src/utils/jwt"

export const createUser = async(userData : Partial<NewUser> = {}) => {

    const unique = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`


    const defaultData = {
        firstName:"test",
        lastName:"user",
        username:`test-${unique}`,
        email : `test-${unique}@gmail.com`,
        password:"admin1234",
        ...userData
        
    }

    const hashedPassword = await hashPassword(defaultData.password)

    const [newUser] = await db.insert(userSchema).values({
        ...defaultData,
        password:hashedPassword
    }).returning()

    const token = generateToken({
        id:newUser.id,
        email:newUser.email,
        username:newUser.username
    })

    return {token , newUser , rawPassword : defaultData.password }

}   

export const createHabit = async(userId:string , habitData : Partial<NewHabit> = {}) => {
    const unique = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`

    const defaultData = {
        name:`test habit ${unique}`,
        description:`a tets habit ${unique}`,
        frequency:"daily",
        targetCount:10,
        ...habitData
    }

    const [newHabit] = await db.insert(habitShchema).values({
        userId,
        ...defaultData
    }).returning();

    
    return newHabit
}

export const cleanUpDb = async() => {
    await db.delete(entriesSchema);
    await db.delete(habitShchema);
    await db.delete(userSchema);
    await db.delete(habitTagsSchema)
}