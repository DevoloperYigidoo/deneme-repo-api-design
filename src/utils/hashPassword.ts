import bcrypt from "bcrypt"
import { env } from "../config/env.js"

export const hashPassword = async(password : string) : Promise<string> => {


    return bcrypt.hash(password , env.BCRYPT_ROUNDS);

}


export const comparePassword = async(hashedPassword :string , password : string) => {


    return await bcrypt.compare(password,hashedPassword);

}