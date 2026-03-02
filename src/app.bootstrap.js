
import { ENC_SECRET_KEY, NODE_ENV, port } from '../config/config.service.js'
import { authRouter, userRouter } from './modules/index.js'
import express from 'express'
import { authenticationDB } from './DB/connection.db.js'
import { globalErrorHandling  } from './common/utils/index.js'
import { generateDecryption, generateEncryption } from './common/utils/security/encryption.security.js'
async function bootstrap() {
    const app = express()
    //convert buffer data
    app.use(express.json())


    //DB
    await authenticationDB()
    //application routing
    app.get('/', (req, res) => res.send('Hello World!'))
    app.use('/auth', authRouter)
    app.use('/user', userRouter)
  

    //invalid routing
    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })
     const ENC_RESULT = await generateEncryption("lol")
    console.log({ENC_SECRET_KEY});
    console.log(ENC_RESULT);
    
    const DEC_RESULT = generateDecryption(ENC_RESULT) 
     console.log(ENC_RESULT , DEC_RESULT);
     
    //error-handling

    app.use(globalErrorHandling )
    
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}
export default bootstrap