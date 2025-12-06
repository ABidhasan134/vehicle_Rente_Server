import { pool } from "../../config/database"


const getAllUser=async()=>{
    const result= await pool.query(`
        SELECT id, name, email, phone, role FROM users
        `)
    return result.rows;
}
// const getOneUser=(payload: Record<string: unknown>)=>{

// }

const getUserById = async (id: string) => {
    const result = await pool.query(
        `SELECT id, name, email, phone, role FROM users WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
};

const getOneUser = async ( email: string, role: string) => {
    // const { email, role } = userInfo;

    const result = await pool.query(
        `SELECT id, name, email, phone, role FROM users WHERE email=$1 AND role=$2`,
        [email,role]
    );

    return result.rows[0] || null;
};

export const userService={getAllUser,getUserById,getOneUser}