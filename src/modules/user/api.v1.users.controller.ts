import { Request, Response } from "express";
import { userService } from "./api.v1.users.service";

const getAllUser=async(req:Request,res:Response)=>{
    try{
        const result= await userService.getAllUser();
        res.status(200).json({success:true, message:"sucessful",result:result})
    }
    catch(error:any){
        console.log("error from user controller", error?.message)
        res.status(500).json({success:false,message:"your are not able to get all user",result:error?.message})
    }
}

export const userController={getAllUser}