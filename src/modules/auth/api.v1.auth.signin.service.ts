import bcrypt from "bcryptjs";
import { pool } from "../../config/database";
import jwt from 'jsonwebtoken'
import config from "../../config";

const logInUser = async (payload: Record<string, unknown>) => {
    const { email, password } = payload;

    if (!email) {
        return 'please provide email';
    }

    const result = await pool.query(
        `SELECT id, name, email, phone, role, password
         FROM users
         WHERE email = $1`,
        [email]
    );

    if (result.rows.length === 0) {
        return null;
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(password as string, user.password);
    if (!match) {
        return { password: false, message: 'wrong password' };
    }

    delete user.password;

    const token = jwt.sign(
        { id:user.id,email: user.email, role: user.role },
        config.seceret_token as string,
        { expiresIn: '5min' }
    );

    return { token, user };
};

export const authLogInService = { logInUser };
