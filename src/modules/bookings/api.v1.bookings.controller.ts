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
    // console.log("Booking error:", error.message);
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
    // console.log("hitting in the booking controller",user) 

    if (!user) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    // ADMIN  CAN GET ALL BOOKINGS
    if (user.role === "admin") {
      const result = await bookingServices.getBookingForAdmin();
      return res.status(200).json({
        success: true,
        message: "All bookings retrieved",
        data:result
      });
    }

    // USER GET ONLY THEIR OWN BOOKINGS
    const result = await bookingServices.getBookingsForUser(user.id);
    return res.status(200).json({
      success: true,
      message: "User bookings retrieved",
      data:result
    });

  } catch (error: any) {
    // console.log("Booking error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const updateBooking = async (req: Request, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const user = req.user;
    // console.log("booking hitting",bookingId,user)
    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const booking = await bookingServices.getBookingById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    // CUSTOMER 
    if (user.role === "user") {
      if (booking.customer_id !== user.id) {
        return res.status(403).json({ success: false, message: "Forbidden" });
      }

      const currentDate = new Date();
      const startDate = new Date(booking.rent_start_date);

      if (currentDate >= startDate) {
        return res.status(400).json({
          success: false,
          message: "Cannot cancel booking after rent start date"
        });
      }

      const updated = await bookingServices.cancelBooking(bookingId, booking.vehicle_id);
      return res.status(200).json({
        success: true,
        message: "Booking cancelled successfully",
        result: updated
      });
    }
    //ADMIN 
   // ADMIN
if (user.role === "admin") {
  const updated = await bookingServices.returnBooking(bookingId, booking.vehicle_id);

  return res.status(200).json({
    success: true,
    message: "Booking marked as returned. Vehicle is now available",
    data: updated
  });
}
    return res.status(403).json({ success: false, message: "Forbidden" });

  } catch (error: any) {
    // console.log("Update booking error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const bookingController = { createBookingControl, getUserByRole,updateBooking };
