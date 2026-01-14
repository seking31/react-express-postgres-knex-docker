export type UUID = string;

// Knowledge Check Block types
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

// UI State types
export type PerBlockState = {
  selectedAnswerId: string | null;
  submitted: boolean;
  isCorrect: boolean | null;
  showWarning: boolean;
};

export type UiStatePayload = {
  stateByBlock: Record<string, PerBlockState>;
};

// API Response types
export type ApiErrorResponse = {
  error: string;
};
