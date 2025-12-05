// api.v1.auth.singin.controller.ts
import { Request, Response } from "express";

const logInUser=async(req:Request,res:Response)=>{
    try{
        console.log("user route hit");
        // const result=await authService.logInUser(req.body)
        res.status(200).json({message:"user Created"})
    }
    catch(error:any){
        console.log("error to create user from contoller",error.message)
        res.status(500).json({message:'user not create conttoller', result:error.message})
    }
}

export const authLogInController={
    logInUser
}