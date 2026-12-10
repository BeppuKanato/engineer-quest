import { NextFunction, Request, Response } from "express";

import { AppError } from "../error/appError";
import { answerPracticeItem, getPracticeSet } from "../service/practiceSet.service";

const getAuthUser = (req: Request) => {
  const user = req.authUser;
  if (!user) throw new AppError(401, "UNAUTHORIZED", "Unauthorized");
  return user;
};

export const getPracticeSetController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = getAuthUser(req);
    res.status(200).json(await getPracticeSet(user.id, String(req.params.setId)));
  } catch (error) { next(error); }
};

export const answerPracticeItemController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = getAuthUser(req);
    const body = (req.body ?? {}) as { correct?: unknown };
    res.status(200).json(await answerPracticeItem(user.id, String(req.params.setId), String(req.params.itemId), body.correct));
  } catch (error) { next(error); }
};
