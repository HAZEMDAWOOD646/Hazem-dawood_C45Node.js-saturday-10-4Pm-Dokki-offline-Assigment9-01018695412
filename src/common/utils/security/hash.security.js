import { compare, genSalt, hash } from "bcrypt";
import { SALT_ROUND } from "../../../../config/config.service.js";
import * as argon2 from "argon2" 
import { approachEnum } from "../../enums/secuirty.enum.js";


   //// FOR HASH PASSWORD OR ANY FIELD IN SIGNUP DATA ////
export const generateHash = async ({palinText , salt=SALT_ROUND , mainor='b', approach="bcrypt"}={})=>{
let hashValue

switch (approach) {
    case approachEnum.argon2:            // HASH BY ARGON2 APPROACH
        hashValue = await argon2.hash(palinText)
        break;

    default:
        const generateSalt = await genSalt(salt , mainor)    // HASH BY BCRYPT APPROACH
    hashValue= await hash(palinText , generateSalt)

        break;
}
return hashValue
}


            ///////     FOR VERFIY FOR LOGIN  ///////

export const compareHash = async ({palinText , cipherText , mainor='b', approach="bcrypt"}={})=>{
let match =false

switch (approach) {
    case approachEnum.argon2:
        match = await argon2.verify( cipherText,palinText)
        break;

    default:
        
    match= await compare(palinText , cipherText)

        break;
}
return true
}



