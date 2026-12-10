import { Router } from "express";

import {
  completeTutorialController,
  getProfileController,
  updateMascotController,
} from "../controller/profile.controller";
import { verifyFirebaseToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/", verifyFirebaseToken, getProfileController);
router.patch("/mascot", verifyFirebaseToken, updateMascotController);
router.post("/tutorial/complete", verifyFirebaseToken, completeTutorialController);

export default router;
