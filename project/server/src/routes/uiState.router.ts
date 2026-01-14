import { Router, type Request, type Response, type NextFunction } from "express";
import { uiStateService } from "../services/index.ts";
import { AppError } from "../middleware/errorHandler.ts";

const uiStateRouter = Router();

function getKeyFromQuery(req: Request): string {
  return typeof req.query.key === "string" ? req.query.key : "knowledge-check";
}

uiStateRouter.get(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const key = getKeyFromQuery(req);
      const payload = await uiStateService.getState(key);
      res.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  }
);

uiStateRouter.post(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const key = getKeyFromQuery(req);
      const state: unknown = req.body;

      if (!uiStateService.isUiStatePayload(state)) {
        throw new AppError(
          400,
          "Body must be { stateByBlock: { [blockId]: PerBlockState } }"
        );
      }

      const saved = await uiStateService.saveState(key, state);
      res.status(200).json(saved);
    } catch (error) {
      next(error);
    }
  }
);

export default uiStateRouter;
