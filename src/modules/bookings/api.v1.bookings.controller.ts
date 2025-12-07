import { Request, Response } from "express";
import { bookingServices } from "./api.v1.bookings.service";

const createBookingControl = async (req: Request, res: Response) => {
    try {
        const result = await bookingServices.createBooking(req.body);

        if (!result.success) {
            return res.status(400).json(result);
        }

        return res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: result.booking
        });
    } catch (error: any) {
        console.log("Booking error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};

export const bookingController={createBookingControl}

