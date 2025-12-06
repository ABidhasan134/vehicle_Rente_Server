import { Request, Response } from "express"
import { vehiclesService } from "./api.v1.vehicles.service"

const addVehicle=async(req:Request, res:Response)=>{
    try{
        const userInfo=req.user;

        console.log("vehicle get hitt",userInfo)
        if(!userInfo || userInfo.role!=='admin'){
            return res.status(401).json({success:false,message:"unarthorize"})
        }
        const result= await vehiclesService.addVehicle(req.body)
       return res.status(201).json({success:true,message:"vahicle add successfuly",result:result})
    }
    catch(error:any){
        return res.status(500).json({success:false, message:'vehicles add fail',result:error.message})
    }
}

export const vehicleController={addVehicle}