import bcrypt from "bcryptjs";
import { pool } from "../../config/database";
import jwt from 'jsonwebtoken'
import config from "../../config";

const logInUser=async(payload: Record<string, unknown>)=>{
    const {email,password}=payload;
    if(!email){
        return 'please provide email'
    }
    // if(password.length<6){
    //     return 'Password have to be 6 digit'
    // }
    const result= await pool.query(`
        SELECT * FROM users WHERE email=$1`,[email])
        // console.log("log in result",result.rows);
    if(result.rows.length===0){
            return null
        }
    const user= result.rows[0];
    const match= await bcrypt.compare(password as string,user.password)        
    if(!match){
        return {password:false,message:'wrong password'}
    }
    // console.log(user);
    const token= jwt.sign({email:user.email,role:user.role},config.seceret_token as string,{expiresIn:'5min'})
    // console.log("token is genareted", token);
    return {token,user}
}



export const authLogInService={ logInUser}