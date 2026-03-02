import mongoose from "mongoose";
import { genderEnum, providerEnum } from "../../common/enums/user.enum.js";


const userSchema = new mongoose.Schema(
    {
firstName : {type:String , required:true , minLength:[2, ' firstname must at least above 2 character your value {VALUE}'] , maxLegnth:25 , trim:true }
 ,lastName: {type:String , required:true , minLength:[2, 'lastname must at least above 2 character your value {VALUE}'] , maxLegnth:25 , trim:true }    
, email :{type:String , required:true , unique:true}
,password:{type:String , required:true} 
, phone : {type :String , required:true}
, confirmEmail:Date
, changeCredetialsTime:Date
,gender:{type : Number , enum:Object.values(genderEnum) , default:genderEnum.Male}
,provider:{type : Number , enum:Object.values(providerEnum) , default:providerEnum.system}
, profilePicture: String
, coverProfilePicture:[String]

}

,

    {
        collection:"Users",
        timestamps:true , 
        strict:true,
        strictQuery:true, 
        optimisticConcurrency:true,
        toJSON:{virtuals:true} , 
        toObject:{virtuals:true} /////  عشان ال getter , setter 
    }
) 



userSchema.virtual("username").set(function(value){
const [firstName ,lastName] = value?.split(' ')
this.set({lastName , firstName})
}).get(function(){
return this.firstName + ' ' + this.lastName

})


export const userModel = mongoose.models.Users || mongoose.model( "Users" , userSchema )


