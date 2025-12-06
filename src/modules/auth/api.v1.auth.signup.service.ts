import bcrypt from "bcryptjs";
import { pool } from "../../config/database";

const createUser=async(payload: Record<string, unknown>)=>{
    const {name,email,password,phone,role}=payload;
    if(!password || typeof password !== "string" || password.length < 6){
        return {status:403,message:'your password should be at lest 6 charecter'}
    }
    const hashedPassword=await bcrypt.hash(password as string,10);
    const result= await pool.query( `
        INSERT INTO users (name, email, password, phone, role)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, name, email, phone, role
        `,
        [name, email, hashedPassword, phone, role])
    // console.log("hashed password",hashedPassword)
    // console.log("sended result",result.rows[0]);
    return result.rows[0]
}



export const authService={ createUser}