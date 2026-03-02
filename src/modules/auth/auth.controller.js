import { Router } from 'express'
import {   login, signup } from './auth.service.js';
import { successResponce } from '../../common/utils/index.js';
const router = Router(); 


router.post("/signup", async (req, res, next) => {
    const account = await signup(req.body)
    return successResponce( {res,  message:"User created successfully  "
           , status:201,                       // كود الحالة
            data:{ account} // ⚡ Plain object عشان مفيش circular reference
})
})



/// LOGIN ///
router.post("/login", async (req, res, next) => {
    const account = await login(req.body)
    return successResponce({res ,data:{account}})
})

export default router