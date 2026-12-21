import {Request,Response,NextFunction} from "express"
import {db} from "../db/connection.js";
import { NewUser, userSchema } from "../db/schemas.js";
import { comparePassword, hashPassword } from "../utils/hashPassword.js";
import { generateToken } from "../utils/jwt.js";
import { eq } from "drizzle-orm";

const register = async(req:Request<any , any , NewUser> , res:Response) => {

    try {


        const hashedPass = await hashPassword(req.body.password);
        const [user]  = await db.insert(userSchema).values({
            ...req.body,
            password:hashedPass
        }).returning({
            id:userSchema.id,
            username:userSchema.username,
            email:userSchema.email,
            created_at:userSchema.createdAt
        })  

        const token = await generateToken({
            id:user.id,
            email:user.email,
            username:user.username
        })

        res.status(201).json({
            message:"User created",
            token,
            user
        })


        
    } catch (error) {
        console.log("User did not created..." , error)
        res.status(500).json({message:"Server hatası"})

    }


}


const login = async(req:Request,res:Response) => {


    try {


        const {email , password} = req.body;
        
        const user = await db.query.userSchema.findFirst({
            where : eq(userSchema.email , email)
        })

        if(!user) {
            return res.status(401).json({message:"INVALID CREDENTIALS"});
        }

        console.log(await comparePassword(user.password,password))
        
        if(!await comparePassword(user.password,password)) {
            return res.status(401).json({message:"INVALID CREDENTIALS"});
        }

        const token = await generateToken({
            id:user.id,
            email:user.email,
            username:user.username
        })

        return res.status(200).json({
            message:"Login success",
            user: {
                id:user.id,
                email:user.email,
                username:user.username,
                created_at:user.createdAt
            },
            token   
        })



        
    } catch (error) {
        console.log("Login not success");
        return res.status(500).json({err:"INVALID LOGIN"})
    }

}


export {
    register,
    login
}

