// api.v1.auth.signin.route.ts
import express from 'express';
import { authLogInController } from './api.v1.auth.signin.controller';

const router= express.Router();

router.post('/',authLogInController.logInUser)

export const authlogInRouter=router;