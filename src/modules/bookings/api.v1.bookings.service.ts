import { pool } from "../../config/database";

const createBooking = async (payload: any) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

    const vehicleRes = await pool.query(
        `SELECT daily_rent_price, availability_status 
         FROM vehicles 
         WHERE id = $1`,
        [vehicle_id]
    );

    if (vehicleRes.rows.length === 0) {
        return { success: false, message: "Vehicle not found" };
    }

    const vehicle = vehicleRes.rows[0];

    if (vehicle.availability_status !== "available") {
        return { success: false, message: "Vehicle is not available" };
    }

    //  days
    const start = new Date(rent_start_date);
    const end = new Date(rent_end_date);

    if (end <= start) {
        return { success: false, message: "End date must be after start date" };
    }

    const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    const total_price = Number(vehicle.daily_rent_price) * diffDays;

    //  Insert booking
    const bookingRes = await pool.query(
        `INSERT INTO bookings (
            customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status
        ) VALUES ($1, $2, $3, $4, $5, 'active')
        RETURNING *`,
        [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price]
    );

    // Update vehicle 
    await pool.query(
        `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
        [vehicle_id]
    );

    return { success: true, booking: bookingRes.rows[0] };
};

const getBooking=async()=>{

}
export const bookingServices={createBooking,getBooking}
