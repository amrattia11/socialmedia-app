import * as validators from "./account.validation"
import { validation } from "../../middleware/validator.middleware";
import accountService from './account.service'
import { Router } from "express";


const router = Router ()

router.post("/signup" ,validation(validators.signup),accountService.signup);
router.post("/signup-gmail" , validation(validators.signupWithGmail),accountService.signupWithGmail)
router.post("/login-gmail" , validation(validators.signupWithGmail),accountService.loginWithGmail)
router.patch("/confirm-email" ,validation(validators.confirmEmail),accountService.confirmEmail)
router.post("/login" ,validation(validators.login),accountService.login);
router.post("/verify-2fa-login" ,validation(validators.verify2faLogin),accountService.verify2FALogin);

router.patch("/send-reset-password" ,validation(validators.sendForgotPasswordCode),accountService.sendForgotCode)
router.patch("/verify-forget-password" ,validation(validators.verifyForgotPassword),accountService.verifyForgotCode)
router.patch("/reset-forget-password" ,validation(validators.resetForgotPassword),accountService.resetForgotCode)
export default router;

