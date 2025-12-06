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
       return res.status(500).json({ success: false, message: error.message });
    }
};

const userDeleteControl=async(req:Request,res:Response)=>{
    // console.log("hitting delete route")
    try{
        const id =req.params.id
        const userInfo=req.user;
        if(!userInfo || userInfo.role!=='admin'){
            return res.status(403).json({
                success: false,
                message: 'Unauthorized: Only admin can delete users'
            });
        }
        const result = await userService.deleteUser(id as string);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        return res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    }
    catch(error:any){
        console.log("Error", error.message)
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const userController={getAllUser,singleUserControl,userDeleteControl}