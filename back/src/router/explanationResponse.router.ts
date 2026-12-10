import { Router } from "express";

import { listPendingExplanationsController, recordExplanationController } from "../controller/explanationResponse.controller";
import { verifyFirebaseToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/", verifyFirebaseToken, listPendingExplanationsController);
router.post("/", verifyFirebaseToken, recordExplanationController);

export default router;
