import express from "express";
import { bookingController } from "./api.v1.bookings.controller";

const router=express.Router();
router.post('/',bookingController.createBookingControl)
export const bookingRouter=router;