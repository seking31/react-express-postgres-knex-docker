import { useEffect, useRef, useState } from "react";
import { fetchUiState, postUiState } from "../services/uiState.service";
import type { UiStatePayload } from "../types/uiState.types";
import type { BlockStateMap } from "./useBlockState";

const DEBOUNCE_MS = 600;

export interface UseUiStatePersistenceOptions {
  onStateLoaded: (state: BlockStateMap) => void;
}

export interface UseUiStatePersistenceReturn {
  hydrated: boolean;
  error: Error | null;
}

export function useUiStatePersistence(
  stateByBlock: BlockStateMap,
  options: UseUiStatePersistenceOptions
): UseUiStatePersistenceReturn {
  const { onStateLoaded } = options;
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchUiState()
      .then((result) => {
        if (!cancelled) {
          onStateLoaded(result?.stateByBlock || {});
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setHydrated(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [onStateLoaded]);

  useEffect(() => {
    if (!hydrated) return;

    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(() => {
      const payload: UiStatePayload = { stateByBlock };
      postUiState(payload).catch((err) => {
        console.error("Failed to persist UI state:", err);
      });
      debounceTimerRef.current = null;
    }, DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [stateByBlock, hydrated]);

  return { hydrated, error };
}
