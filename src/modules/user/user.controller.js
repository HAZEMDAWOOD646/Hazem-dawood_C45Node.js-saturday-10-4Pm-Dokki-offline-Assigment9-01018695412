import { Router } from "express";
import { profile } from "./user.service.js";
const router=Router()

router.get("/:userId" ,async (req,res,next)=>{
    const result  = await profile(req.params.id)
    return successResponce({res  ,data:{result}})
   
})
export default router