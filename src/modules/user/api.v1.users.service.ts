import { pool } from "../../config/database";

const getAllUser = async () => {
  const result = await pool.query(`
        SELECT id, name, email, phone, role FROM users
        `);
  return result.rows;
};

const getUserById = async (id: string) => {
  const result = await pool.query(
    `SELECT id, name, email, phone, role FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

const getOneUser = async (email: string, role: string) => {
  // const { email, role } = userInfo;
  const result = await pool.query(
    `SELECT id, name, email, phone, role FROM users WHERE email=$1 AND role=$2`,
    [email, role]
  );

  return result.rows[0] || null;
};

const deleteUser = async (id: string) => {

  // Check if user has active bookings
  const activeBooking = await pool.query(
    `SELECT id FROM bookings 
     WHERE customer_id = $1 AND status != 'returned'
     LIMIT 1`,
    [id]
  );

  if (activeBooking.rows.length > 0) {
    return { success:false,message: "active_booking" };
  }

  //Delete the user
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );

  if (result.rows.length === 0) {
    return { message: "not_found" };
  }

  return { message: "deleted", data: result.rows[0] };
};


export const userService = { getAllUser, getUserById, getOneUser,deleteUser };
