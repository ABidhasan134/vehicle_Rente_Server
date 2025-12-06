// api.v1.auth.singup.controller.ts
import { Request, Response } from "express";
import { authService } from "./api.v1.auth.signup.service";

const createUser=async(req:Request,res:Response)=>{
    try{
        // console.log("user route hit");
        const result=await authService.createUser(req.body)
        // console.log("result from controller", result)
        res.status(200).json({success:true,message:"user Created",result:result})
    }
    catch(error:any){
        // console.log("error to create user from contoller",error.message)
        res.status(500).json({success:false,message:'user not create conttoller', result:error.message})
    }
}

export const authConttroller={
    createUser
}