import { Router } from "express";
import profileService from "./profile.service";
import { authentication } from "../../middleware/auth.middleware";
import { validation } from "../../middleware/validator.middleware";
import * as validators from "./profile.validation"
import { TokenEnum } from "../../utils/security/token.security";
const router = Router();

router.get("/" , authentication() , profileService.profile)
router.post("/refresh-token" , authentication(TokenEnum.refresh),  profileService.refreshToken)
router.post("/logout" , authentication(), validation(validators.logout), profileService.logout)

router.patch("/update-basic", authentication(), validation(validators.updateBasic), profileService.updateBasicInfo)
router.patch("/update-password", authentication(), validation(validators.updatePassword), profileService.updatePassword)
router.patch("/request-email-update", authentication(), validation(validators.requestEmailUpdate), profileService.requestEmailUpdate)
router.patch("/confirm-email-update", authentication(), validation(validators.confirmEmailUpdate), profileService.confirmEmailUpdate)

router.post("/send-email", authentication(), validation(validators.sendMailWithTags), profileService.sendEmailWithTags)

router.patch("/2fa/enable", authentication(), validation(validators.twofaEnable), profileService.twoFAEnable)
router.patch("/2fa/verify", authentication(), validation(validators.twofaVerify), profileService.twoFAVerify)
router.patch("/2fa/disable", authentication(), validation(validators.twofaDisable), profileService.twoFADisable)

export default router

