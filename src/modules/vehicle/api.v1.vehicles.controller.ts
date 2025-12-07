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

const allVehicles=async(req:Request,res:Response)=>{
    try{
        const result= await vehiclesService.getingAllVehical()
        console.log("hitting get vehicle",result);
       return res.status(201).json({success:true,message:"all vahicle get successfuly",result:result})
    }
    catch(error:any){
        console.log('error from getting vehicle',error.message)
        return res.status(500).json({success:false, message:'vehicles add fail',result:error.message})
    }
}
const singelVehicles=async(req:Request,res:Response)=>{
    try{
        const id =req.params.id;
        const result=await vehiclesService.getSingleVehical(id as string)
    return res.status(200).json({success:true,message:"single vahicle get successfuly",result:result})
    }
    catch(error:any){
        console.log('error from getting single vehicle',error.message)
        return res.status(500).json({success:false, message:'vehicles not get',result:error.message})
    }
}
const deleteVehicles = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const userInfo = req.user;

    if (!userInfo || userInfo.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const result = await vehiclesService.deleteSingleVehical(id as string);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
      deleted: result,
    });

  } catch (error: any) {
    console.log("error from delete single vehicle", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const vehicleController={addVehicle,allVehicles,singelVehicles,deleteVehicles}