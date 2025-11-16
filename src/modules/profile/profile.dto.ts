import {z} from 'zod'
import { logout } from "./profile.validation";

export type ILogoutDto = z.infer<typeof logout.body>

