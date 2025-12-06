import express from 'express'
import { vehicleController } from './api.v1.vehicles.controller';
import auth from '../../middleware/auth';

const router= express.Router();
router.post('/',auth(),vehicleController.addVehicle)
export const vehiclesRoutes=router;