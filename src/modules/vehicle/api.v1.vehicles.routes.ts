import express from 'express'
import { vehicleController } from './api.v1.vehicles.controller';
import auth from '../../middleware/auth';

const router= express.Router();
router.post('/',auth('admin'),vehicleController.addVehicle)
router.get('/',vehicleController.allVehicles)
router.get('/:vehicleId',vehicleController.singelVehicles)
router.delete('/:vehicleId',auth('admin'),vehicleController.deleteVehicles)
router.put('/:vehicleId',auth('admin'),vehicleController.updatedVehicles)
export const vehiclesRoutes=router;