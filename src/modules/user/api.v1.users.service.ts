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
    // need to find for active booking (leater)
    const result = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING id`,
        [id]
    );
    // console.log("deleted result",deleteUser);

    return result.rowCount || null; 
};

export const userService = { getAllUser, getUserById, getOneUser,deleteUser };
