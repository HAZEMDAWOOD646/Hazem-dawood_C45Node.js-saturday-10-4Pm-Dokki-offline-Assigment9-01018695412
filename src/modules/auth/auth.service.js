import { SALT_ROUND } from "../../../config/config.service.js"
import { approachEnum } from "../../common/enums/secuirty.enum.js"
import { conflictException, generateHash, notFoundException ,compareHash, generateEncryption, generateDecryption } from "../../common/utils/index.js"
import { create, findOne , userModel } from "../../DB/index.js"
import {hash , compare, genSalt} from "bcrypt"



                   /// SIGNUP ///
export const signup = async (inputs) => {

   const {username , password , email , phone} = inputs
   const checkUserExist = await findOne({
      filter:{email},
      model:userModel 
   })

   if(checkUserExist)
      {
         throw conflictException({message:"Email Exist"  ,status:409})
      }

      const user = create(
         {
            model :userModel , 
           // data : {username , password :await hash(password,SALT_ROUND) , email , phone}
           //  data : {username , password :await generatHash( {palinText:password , approach:"bcrypt"}) , email , phone}
             data : {username , password :await generateHash({palinText:password , approach:approachEnum.argon2}) , email , phone:await generateEncryption( phone)}
         }
      )
         return user
   }




               /// LOGIN ///

export const login = async (inputs) => {

   const { password , email } = inputs
   const checkUserExist = await findOne({model:userModel , filter:{email:email}})
        // const salt = await genSalt(SALT_ROUND , 'a') لو عاوز تغيرها لي الجوريزم ال (a)
   
        if(!checkUserExist)
      {
         throw notFoundException({message:" account Email not Exist"  ,status:409})
      }

               // NATURAL COMPARE BY BCRYPT
   // if (!await compare(password , checkUserExist.password)){
   //    return notFoundException({message:"INVALID LOGIN CRDINTIALS"})
   // }
   //       return checkUserExist
   



           ///BY BCRYPT APPROACH ///
// if (!await compareHash({palinText:password , cipherText:checkUserExist.password})){


//       return notFoundException({message:"INVALID LOGIN CRDINTIALS"})
//    }
//          return checkUserExist
// }
  



if (!await compareHash({palinText:password , cipherText:checkUserExist.password , approach:approachEnum.argon2})){


      return notFoundException({message:"INVALID LOGIN CRDINTIALS"})
   }
         checkUserExist.phone = await generateDecryption(checkUserExist.phone)
         return checkUserExist
}
  
