// app.ts
import express, { Request, Response } from 'express'
import dbInit from './config/database'
import { authRouter } from './modules/auth/api.v1.auth.signup.route';
import { authlogInRouter } from './modules/auth/api.v1.auth.signin.route';
import { userRouter } from './modules/user/api.v1.users.routes';
import { vehiclesRoutes } from './modules/vehicle/api.v1.vehicles.routes';
import { bookingRouter } from './modules/bookings/api.v1.bookings.routes';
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
app.use('/api/v1/users',userRouter)
// vehicle
app.use('/api/v1/vehicles',vehiclesRoutes)
// booking
app.use('/api/v1/bookings',bookingRouter)

// 404 route
app.use((req:Request,res:Response)=>{
  res.status(404).json({
    status:404,
    message: 'Route not found',
    result:[]
  })
})
export default app