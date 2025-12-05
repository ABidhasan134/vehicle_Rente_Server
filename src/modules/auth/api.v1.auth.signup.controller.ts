// api.v1.auth.singup.controller.ts
import { Request, Response } from "express";

const createUser=async(req:Request,res:Response)=>{
    try{
        console.log("user route hit");
        res.status(200).json({message:"user Created"})
    }
    catch(error:any){
        console.log("error to create user from contoller",error.message)
        res.status(500).json({message:'user not create conttoller', result:error.message})
    }
}

export const authConttroller={
    createUser
}