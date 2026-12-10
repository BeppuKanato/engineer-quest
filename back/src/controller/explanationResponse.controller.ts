import { NextFunction, Request, Response } from "express";

import { AppError } from "../error/appError";
import { listPendingExplanations, recordExplanation } from "../service/explanationResponse.service";

const getAuthUser = (req: Request) => {
  const user = req.authUser;
  if (!user) throw new AppError(401, "UNAUTHORIZED", "Unauthorized");
  return user;
};

export const listPendingExplanationsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = getAuthUser(req);
    res.status(200).json(await listPendingExplanations(user.id, req.query.courseId, req.query.phaseKey));
  } catch (error) { next(error); }
};

export const recordExplanationController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = getAuthUser(req);
    const body = (req.body ?? {}) as { courseId?: unknown; phaseKey?: unknown; promptId?: unknown; status?: unknown; text?: unknown };
    res.status(201).json(await recordExplanation(user.id, body));
  } catch (error) { next(error); }
};
