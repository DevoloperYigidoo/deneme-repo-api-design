import { Router , Request, Response} from "express";
import {z} from "zod"
import { validateBody, validateParams } from "../middleware/validate.js";
import { authMiddleware } from "../middleware/auth.js";
import { createHabit, getUserHabits, updateHabit } from "../contollers/habitController.js";

const habitSchema = z.object({
    name:z.string().min(4)
})
const paramSchema = z.object({
    id:z.coerce.number().int().positive()
})

const router = Router();

router.use(authMiddleware)

router.get('/' , getUserHabits )

router.get('/:id' , (req,res) => {

    res.json({message:"got one habit"}).status(200)

})


router.put('/:id' , updateHabit)

router.post('/' , createHabit)

router.delete('/:id' , validateParams(paramSchema) , (req,res) => {
    console.log(req.params)
    res.json({message:"Habit deleted"}).status(200)

})


router.post('/:id/completed' , (req,res) => {

    res.json({message:"Habit completed"}).status(201)

})


export default router