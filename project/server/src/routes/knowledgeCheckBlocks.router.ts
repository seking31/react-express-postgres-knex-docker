import { Router, type Request, type Response, type NextFunction } from "express";
import { knowledgeCheckBlocksService } from "../services/index.ts";

const knowledgeCheckBlocksRouter = Router();

knowledgeCheckBlocksRouter.get(
  "/",
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const blocks = await knowledgeCheckBlocksService.getAllBlocks();
      res.status(200).json(blocks);
    } catch (error) {
      next(error);
    }
  }
);

export default knowledgeCheckBlocksRouter;
