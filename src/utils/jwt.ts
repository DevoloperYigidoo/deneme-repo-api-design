import { env } from "../config/env.js";
import {createSecretKey} from "crypto"
import {JWTPayload, jwtVerify, SignJWT} from "jose"
import {z} from "zod"
export interface JwtPayload extends JWTPayload {
    id:string;
    email:string;
    username:string;
}


const tokenSchema = z.object({
    id:z.string(),
    username:z.string(),
    email:z.email()
})


export const generateToken = (payload : JwtPayload) : Promise<string> => {
    const secret = env.JWT_SECRET
    const secretKey = createSecretKey(secret,"utf-8");
    
    return new SignJWT(payload).setProtectedHeader({alg:'HS256'}).setExpirationTime(env.JWT_EXPIRES_IN ||'7d').setIssuedAt().sign(secretKey);


}

export const verifyToken = async(token : string) : Promise<JwtPayload> => {

    const secretKey = createSecretKey(env.JWT_SECRET , "utf-8");

    const {payload} = await jwtVerify(token , secretKey)
    const data = tokenSchema.safeParse(payload);
    if(!data.success) throw new Error("asdas");
    return data.data

}