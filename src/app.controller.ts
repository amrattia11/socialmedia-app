//ENV
import {resolve} from 'node:path'
import { config } from 'dotenv'
config({path:resolve("./config/.env.development")})
//EXPRESS
import  type  { Express, Request, Response } from 'express'
import express  from 'express'
//LOG
import {log } from 'node:console'
//THIRD MIDDLEWARE
import cors from 'cors'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
// --- GraphQL ---
import { createHandler } from 'graphql-http/lib/use/express'
import { buildSchema as buildGraphqlSchema } from './graphql'


//MODULE ROUTING
import mediaController from "./modules/media/media.controller"
import accountController from "./modules/account/account.controller"
import profileController from "./modules/profile/profile.controller"
import { globalErrorHandeling } from './utils/response/error.response'
import connectDB from './DB/connections.db'


 const limiter = rateLimit({
    windowMs:60 * 60000,
    limit:2000,
    message:{error:"Too many request please try again"},
    statusCode : 429
   })

const bootstrap = async (): Promise<void> =>{
  const app : Express = express()
  const port : number| String = process.env.PORT || 5000;
   
    app.use(cors() ,express.json() , helmet() , limiter)
   
    //app routing
   app.get("/" ,(req:Request,res:Response) => {
        res.json({message : `welcome to ${process.env.APPLICATION_NAME} backend landeng page` })
    })
   
    //modules
   
   app.use("/account", accountController)
   app.use("/profile", profileController)
   app.use("/media", mediaController);
   app.use("{/*dummy}",(req:Request, res:Response)=>{
    return res.status(404).json({message : "In-valid application routing please check the method and url"})
    })


    // GraphQL route using graphql-http
    try {
      const schema = buildGraphqlSchema()
      app.all('/graphql', createHandler({ schema }))
    } catch (e) {
      log('GraphQL schema failed to load', e)
    }

   app.use(globalErrorHandeling)

   await connectDB()
   
   app.listen(port, () =>{
        log(`server is running on port ::: ${port}`)

    } )
}
export default bootstrap
