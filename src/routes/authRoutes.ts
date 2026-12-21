import { Router } from "express";
import { validateBody } from "../middleware/validate.js";
import { insertUserSchema } from "../db/schemas.js";
import { login, register } from "../contollers/authController.js";
import {z} from "zod"

const loginSchema = z.object({
    email: z.email('Invalid email'),
    password : z.string().min(1 , 'Password required'),
})
const router = Router();

router.post('/register'  , validateBody(insertUserSchema) , register)

router.post('/login' , validateBody(loginSchema) ,login)

export default router