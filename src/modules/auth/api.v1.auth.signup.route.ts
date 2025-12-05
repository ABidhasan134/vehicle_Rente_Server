// api.v1.auth.signup.route.ts
import express from 'express';
import { authConttroller } from './api.v1.auth.signup.controller';

const router= express.Router();

router.post('/',authConttroller.createUser)

export const authRouter=router;