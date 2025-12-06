import express from 'express';
import { userController } from './api.v1.users.controller';
import auth from '../../middleware/auth';

const router= express.Router();

router.get('/',auth('admin'),userController.getAllUser)
router.get("/:id", auth("admin", "user"), userController.singleUserControl);
router.delete("/:id", auth("admin"), userController.userDeleteControl);
export const userRouter=router;