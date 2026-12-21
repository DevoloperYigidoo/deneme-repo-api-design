import { Request, Response, NextFunction } from "express"
import { JwtPayload, verifyToken } from "../utils/jwt.js"

export interface AuthenticateRequest extends Request {
    user?: JwtPayload
}


export const authMiddleware = async (req: AuthenticateRequest, res: Response, next: NextFunction) => {


    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Geçersiz istek..." });
    }

    const bearerToken = header.split(" ")[1];

    
    try {
        const paylaod = await verifyToken(bearerToken);

        req.user = paylaod;
        next();

    } catch (error) {
        console.log("Invalid data" , error)
        return res.status(500).json({message:"Server Error"});
    }


}