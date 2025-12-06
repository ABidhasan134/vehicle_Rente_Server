// api.v1.users.controller.ts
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
const singleUserControl = async (req: Request, res: Response) => {
    try {
        // decoded set data 
        const userInfo = req.user;
        const id= req.params.id;
        if(!userInfo){
            return res.status(401).json({success:true,message:'Unauthorized'})
        }

        if (userInfo?.role === "admin") {
            // Admin can fetch any user by ID
            const result = await userService.getUserById(id as string);
            // console.log('user detail for admin',result)
            return res.status(200).json({ success: true,message:'Users retrieved successfully', result });
        }

        // // Normal user 
        const result = await userService.getOneUser(userInfo.email,userInfo.role);
        return res.status(200).json({
            success: true,
            message:'Users retrieved successfully',
            result,
        });

    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};


export const userController={getAllUser,singleUserControl}