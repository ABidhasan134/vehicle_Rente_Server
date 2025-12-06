import express from 'express';
import { userController } from './api.v1.users.controller';
import auth from '../../middleware/auth';

const router= express.Router();

router.get('/',auth('admin'),userController.getAllUser)
router.get("/:id", auth("admin", "user"), userController.singleUserControl);
export const userRouter=router;