import { Request, Response } from "express";
import { bookingServices } from "./api.v1.bookings.service";

const createBookingControl = async (req: Request, res: Response) => {
  try {
    const result = await bookingServices.createBooking(req.body);

    if (!result.success) {
      return res.status(400).json({success:false,message:'booking fail'});
    }

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      result: result.booking,
    });
  } catch (error: any) {
    console.log("Booking error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getUserByRole = async (req: Request, res: Response) => {
  try {
    // const id = req.params.id;
    const user = req.user;
    console.log("hitting in the booking controller",user) 

    if (!user) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    // ADMIN → CAN GET ALL BOOKINGS
    if (user.role === "admin") {
      const result = await bookingServices.getBookingForAdmin();
      return res.status(200).json({
        success: true,
        message: "All bookings retrieved",
        result
      });
    }

    // USER → GET ONLY THEIR OWN BOOKINGS
    const result = await bookingServices.getBookingsForUser(user.id);
    return res.status(200).json({
      success: true,
      message: "User bookings retrieved",
      result
    });

  } catch (error: any) {
    console.log("Booking error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const bookingController = { createBookingControl, getUserByRole };
