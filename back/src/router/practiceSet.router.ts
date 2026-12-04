import { Router } from "express";

import { answerPracticeItemController, getPracticeSetController } from "../controller/practiceSet.controller";
import { verifyFirebaseToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/:setId", verifyFirebaseToken, getPracticeSetController);
router.post("/:setId/items/:itemId/answer", verifyFirebaseToken, answerPracticeItemController);

export default router;
