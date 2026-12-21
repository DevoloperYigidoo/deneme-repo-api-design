import { Router } from "express";

const router = Router();

router.get('/' , (req,res) => {

    res.json({message:"users"}).status(200)

})

router.get('/:id' , (req,res) => {

    res.json({message:"user got one"}).status(200)

})

router.put('/:id' , (req,res) => {

    res.json({message:"users updated"}).status(200)

})
router.delete('/:id' , (req,res) => {

    res.json({message:"users deleted"}).status(200)

})


export default router