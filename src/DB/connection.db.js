import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";
import { userModel } from "./models/user.model.js";

export const authenticationDB = async ()=>
{
    try{
        const checkDb = await mongoose.connect(DB_URI)
       console.log(checkDb);
       await userModel.syncIndexes()
        console.log("DB CONNECTED SUCCESSFULLY" );
        
    }
    catch(err)
    {
console.log("FAIL TO CONNECT TO DB" , err);

    }
}