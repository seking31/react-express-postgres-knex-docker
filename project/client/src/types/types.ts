export type UUID = string;

export type KnowledgeCheckAnswer = {
  id: UUID;
  text: string | null;
  isCorrect: boolean;
  pos: number;
};

export type KnowledgeCheckQuestion = {
  id: UUID;
  text: string | null;
};

export type KnowledgeCheckMedia = {
  id: UUID;
  type: string | null;
  url: string | null;
};

export type KnowledgeCheckBlockData = {
  id: UUID;
  feedback: string | null;
  question: KnowledgeCheckQuestion | null;
  media: KnowledgeCheckMedia | null;
  answers: KnowledgeCheckAnswer[];
};

// Re-export UI state types from consolidated location
export type { PerBlockState, UiStatePayload } from "./uiState.types";
export { DEFAULT_BLOCK_STATE } from "./uiState.types";
