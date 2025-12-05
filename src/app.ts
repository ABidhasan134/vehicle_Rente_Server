import express, { Request, Response } from 'express'
import dbInit from './config/database'
const app = express()
// calling data to conncet
dbInit();
// genarel route
app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})
// user route
// app.use('api/v1/users')

// 404 route
// app.use((req:Request,res:Response)=>{
//   res.status(404).json({
//     status:404,
//     message: 'Route not found',
//     result:[]
//   })
// })
export default app