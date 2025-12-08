// api.v1.users.controller.ts
import { Request, Response } from "express";
import { userService } from "./api.v1.users.service";

const getAllUser=async(req:Request,res:Response)=>{
    try{
        const result= await userService.getAllUser();
        res.status(200).json({success:true, message:"sucessful",data:result})
    }
    catch(error:any){
        // console.log("error from user controller", error?.message)
        res.status(500).json({success:false,message:"your are not able to get all user",result:error?.message})
    }
}
const singleUserControl = async (req: Request, res: Response) => {
    try {
        // decoded set data 
        const userInfo = req.user;
        const id= req.params.userId;
        if(!userInfo){
            return res.status(401).json({success:true,message:'Unauthorized'})
        }

        if (userInfo?.role === "admin") {
            // Admin can fetch any user by ID
            const result = await userService.getUserById(id as string);
            // console.log('user detail for admin',result)
            return res.status(200).json({ success: true,message:'Users retrieved successfully', result });
        }

        // Normal user 
        const result = await userService.getOneUser(userInfo.email,userInfo.role);
        return res.status(200).json({
            success: true,
            message:'Users retrieved successfully',
            data:result,
        });

    } catch (error: any) {
       return res.status(500).json({ success: false, message: error.message });
    }
};

const deleteUserController = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const user = req.user;

    // Only admin can delete users
    if (!user || user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const result = await userService.deleteUser(userId as string);

    if (result.message === "not_found") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (result.message === "active_booking") {
      return res.status(400).json({
        success: false,
        message: "Cannot delete user: Active bookings exist",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: result.data,
    });

  } catch (error: any) {
    // console.log("Delete user error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


export const userController={getAllUser,singleUserControl,deleteUserController}