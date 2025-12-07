import express from "express";
import { bookingController } from "./api.v1.bookings.controller";
import auth from "../../middleware/auth";

const router=express.Router();
router.post('/',auth('admin','user'),bookingController.createBookingControl)
router.get('/',auth('admin','user'),bookingController.getUserByRole)
export const bookingRouter=router;