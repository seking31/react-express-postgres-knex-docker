// UI State types - consolidated
export type PerBlockState = {
  selectedAnswerId: string | null;
  submitted: boolean;
  isCorrect: boolean | null;
  showWarning: boolean;
};

export type UiStatePayload = {
  stateByBlock: Record<string, PerBlockState>;
};

export const DEFAULT_BLOCK_STATE: PerBlockState = {
  selectedAnswerId: null,
  submitted: false,
  isCorrect: null,
  showWarning: false,
};
