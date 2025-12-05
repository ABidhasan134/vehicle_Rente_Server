import express from 'express';
import { userController } from './api.v1.users.controller';
import auth from '../../middleware/auth';

const router= express.Router();

router.get('/',auth('admin'),userController.getAllUser)
export const userRouter=router;