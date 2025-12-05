// app.ts
import express, { Request, Response } from 'express'
import dbInit from './config/database'
import { authRouter } from './modules/auth/api.v1.auth.signup.route';
import { authlogInRouter } from './modules/auth/api.v1.auth.signin.route';
const app = express()

app.use(express.json())
// calling data to conncet
dbInit();
// genarel route
app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})
// user route
app.use('/api/v1/auth/signup',authRouter)
app.use('/api/v1/auth/signin',authlogInRouter)

// 404 route
app.use((req:Request,res:Response)=>{
  res.status(404).json({
    status:404,
    message: 'Route not found',
    result:[]
  })
})
export default app