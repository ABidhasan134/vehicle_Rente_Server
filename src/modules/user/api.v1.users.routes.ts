import express from 'express';
import { userController } from './api.v1.users.controller';

const router= express.Router();

router.get('/',userController.getAllUser)
export const userRouter=router;