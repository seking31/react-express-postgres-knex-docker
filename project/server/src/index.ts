import express from "express";
import morgan from "morgan";
import knowledgeCheckBlocksRouter from "./routes/knowledgeCheckBlocks.router.ts";
import uiStateRouter from "./routes/uiState.router.ts";
import { corsMiddleware, errorHandler } from "./middleware/index.ts";

const app = express();
const port = 5001;

app.use(express.json());
app.use(morgan("dev"));
app.use(corsMiddleware);

app.use("/knowledge-check-blocks", knowledgeCheckBlocksRouter);
app.use("/ui-state", uiStateRouter);

app.use(errorHandler);

app.listen(port, () => console.log(`Listening on port ${port}`));
