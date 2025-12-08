// api.v1.auth.singin.controller.ts
import { Request, Response } from "express";
import { authLogInService } from "./api.v1.auth.signin.service";

const logInUser=async(req:Request,res:Response)=>{
    try{
        // console.log("user route hit",req.body);
        const result=await authLogInService.logInUser(req.body)
        // console.log(result)
        res.status(200).json({message:"user is now login ",result:result})
    }
    catch(error:any){
        // console.log("error to login user from contoller",error.message)
        res.status(500).json({message:'user not create conttoller', result:error.message})
    }
}

export const authLogInController={
    logInUser
}