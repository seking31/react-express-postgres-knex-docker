import { uiStateRepository } from "../repositories/index.ts";
import type { UiStatePayload, PerBlockState } from "../types/index.ts";

const DEFAULT_STATE: UiStatePayload = { stateByBlock: {} };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPerBlockState(value: unknown): value is PerBlockState {
  if (!isRecord(value)) return false;

  const v = value as Record<string, unknown>;

  if (
    !("selectedAnswerId" in v) ||
    !("submitted" in v) ||
    !("isCorrect" in v) ||
    !("showWarning" in v)
  ) {
    return false;
  }

  const selectedAnswerIdOk =
    v.selectedAnswerId === null || typeof v.selectedAnswerId === "string";
  const submittedOk = typeof v.submitted === "boolean";
  const isCorrectOk = v.isCorrect === null || typeof v.isCorrect === "boolean";
  const showWarningOk = typeof v.showWarning === "boolean";

  return selectedAnswerIdOk && submittedOk && isCorrectOk && showWarningOk;
}

export function isUiStatePayload(value: unknown): value is UiStatePayload {
  if (!isRecord(value)) return false;

  const v = value as Record<string, unknown>;
  if (!("stateByBlock" in v) || !isRecord(v.stateByBlock)) return false;

  for (const blockState of Object.values(v.stateByBlock)) {
    if (!isPerBlockState(blockState)) return false;
  }

  return true;
}

export async function getState(key: string): Promise<UiStatePayload> {
  const state = await uiStateRepository.findByKey(key);
  return isUiStatePayload(state) ? state : DEFAULT_STATE;
}

export async function saveState(key: string, state: UiStatePayload): Promise<UiStatePayload> {
  await uiStateRepository.upsert(key, state);
  return state;
}
