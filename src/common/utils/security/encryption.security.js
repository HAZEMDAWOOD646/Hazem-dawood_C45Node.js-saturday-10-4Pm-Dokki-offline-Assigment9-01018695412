import crypto from "node:crypto"
import { buffer } from "node:stream/consumers";
import { ENC_SECRET_KEY, IV_LENGTH } from "../../../../config/config.service.js";




export const generateEncryption = async (palinText )=>
    {
        const iv = crypto.randomBytes(IV_LENGTH)

        const cipherIV = crypto.createCipheriv('aes-256-cbc' , ENC_SECRET_KEY , iv)
        let cipherText = cipherIV.update(palinText , 'utf-8' , 'hex')
        cipherText += cipherIV.final('hex')   

        console.log({iv , ivT:iv.toString('hex') , cipherText , cipherIV});
        return `${iv.toString('hex')}:${cipherText}`
    }


    export const generateDecryption = async (cipherText)=>
    {
        const [iv , encrypteData]  = cipherText.split(':') || [] 
        const ivLikeBinary = Buffer.from(iv ,'hex')
        let decipherIv = crypto.createDecipheriv('aes-256-cbc' , ENC_SECRET_KEY , ivLikeBinary)
     let palinText = decipherIv.update(encrypteData, 'hex' , 'utf-8')
      palinText += decipherIv.final('utf-8') 
     console.log({iv , encrypteData , ivLikeBinary , decipherIv});

     return palinText
    }