import express from 'express';
import { userController } from './api.v1.users.controller';
import auth from '../../middleware/auth';

const router= express.Router();

router.get('/',auth('admin'),userController.getAllUser)
router.get("/:userId", auth("admin", "user"), userController.singleUserControl);
router.delete("/:userId", auth("admin"), userController.deleteUserController);
export const userRouter=router;