import type { UiStatePayload } from "../types/uiState.types";

export type { PerBlockState, UiStatePayload } from "../types/uiState.types";

export async function fetchUiState(): Promise<UiStatePayload> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("Missing API base URL.");
  }

  const url = new URL("/ui-state", baseUrl).toString();

  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch UI state: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as UiStatePayload;
}

export async function postUiState(uiState: UiStatePayload): Promise<unknown> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("Missing API base URL.");
  }

  const url = new URL("/ui-state", baseUrl).toString();

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(uiState),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to post UI state: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as unknown;
}
