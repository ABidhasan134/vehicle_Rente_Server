import { pool } from "../../config/database";

const createBooking = async (payload: any) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  // 1. Check vehicle exists
  const vehicleRes = await pool.query(
    `SELECT daily_rent_price FROM vehicles WHERE id = $1`,
    [vehicle_id]
  );

  if (vehicleRes.rows.length === 0) {
    return { success: false, message: "Vehicle not found" };
  }

  // 2. Check overlapping bookings
  const overlapping = await pool.query(
    `SELECT * FROM bookings
     WHERE vehicle_id = $1
     AND status = 'active'
     AND NOT ($2 > rent_end_date OR $3 < rent_start_date)`,
    [vehicle_id, rent_start_date, rent_end_date]
  );

  if (overlapping.rows.length > 0) {
    return { success: false, message: "Vehicle already booked in this date range" };
  }

  // 3. Calculate total days
  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  const price = Number(vehicleRes.rows[0].daily_rent_price) * diffDays;

  // 4. Create booking
  const bookingRes = await pool.query(
    `INSERT INTO bookings (
        customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status
     ) VALUES ($1, $2, $3, $4, $5, 'active')
     RETURNING *`,
    [customer_id, vehicle_id, rent_start_date, rent_end_date, price]
  );

  return { success: true, booking: bookingRes.rows[0] };
};


const getBookingForAdmin=async()=>{
    const result= await pool.query(`
        SELECT * FROM bookings `)
    return result.rows || null
    
}
const getBookingsForUser = async (userId: number) => {
  const result = await pool.query(
    `SELECT * FROM bookings WHERE customer_id = $1`,
    [userId]
  );
  console.log('user boding finding',result,userId)
  return result.rows;
};

const getBookingById = async (id: number) => {
  const result = await pool.query(
    `SELECT * FROM bookings WHERE id=$1`,
    [id]
  );
  return result.rows[0] || null;
};

const cancelBooking = async (bookingId: number, vehicleId: number) => {
  const result = await pool.query(
    `UPDATE bookings SET status='cancelled' WHERE id=$1 RETURNING *`,
    [bookingId]
  );

  await pool.query(
    `UPDATE vehicles SET availability_status='available' WHERE id=$1`,
    [vehicleId]
  );

  return result.rows[0];
};

const returnBooking = async (bookingId: number, vehicleId: number) => {
  const result = await pool.query(
    `UPDATE bookings SET status='returned' WHERE id=$1 RETURNING *`,
    [bookingId]
  );

  await pool.query(
    `UPDATE vehicles SET availability_status='available' WHERE id=$1`,
    [vehicleId]
  );

  return result.rows[0];
};



export const bookingServices={createBooking,getBookingsForUser,getBookingForAdmin,getBookingById,cancelBooking,returnBooking}
