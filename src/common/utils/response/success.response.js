export const  successResponce =async ({res , message='DONE' ,status=200 , data=undefined})=>
    {
return res.status(status).json( { message ,status, data })
    }