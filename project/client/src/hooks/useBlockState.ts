import { useState, useCallback } from "react";
import type { PerBlockState } from "../types/uiState.types";
import { DEFAULT_BLOCK_STATE } from "../types/uiState.types";

export type BlockStateMap = Record<string, PerBlockState>;

export interface UseBlockStateReturn {
  stateByBlock: BlockStateMap;
  setStateByBlock: React.Dispatch<React.SetStateAction<BlockStateMap>>;
  getBlockState: (blockKey: string) => PerBlockState;
  setBlockState: (blockKey: string, next: Partial<PerBlockState>) => void;
  resetBlock: (blockKey: string) => void;
  submitBlock: (blockKey: string, isCorrect: boolean) => void;
}

export function useBlockState(
  initialState: BlockStateMap = {}
): UseBlockStateReturn {
  const [stateByBlock, setStateByBlock] = useState<BlockStateMap>(initialState);

  const getBlockState = useCallback(
    (blockKey: string): PerBlockState => {
      return stateByBlock[blockKey] ?? { ...DEFAULT_BLOCK_STATE };
    },
    [stateByBlock]
  );

  const setBlockState = useCallback(
    (blockKey: string, next: Partial<PerBlockState>) => {
      setStateByBlock((prev) => {
        const current = prev[blockKey] ?? { ...DEFAULT_BLOCK_STATE };
        return {
          ...prev,
          [blockKey]: { ...current, ...next },
        };
      });
    },
    []
  );

  const resetBlock = useCallback((blockKey: string) => {
    setStateByBlock((prev) => ({
      ...prev,
      [blockKey]: { ...DEFAULT_BLOCK_STATE },
    }));
  }, []);

  const submitBlock = useCallback(
    (blockKey: string, isCorrect: boolean) => {
      setBlockState(blockKey, {
        submitted: true,
        isCorrect,
        showWarning: false,
      });
    },
    [setBlockState]
  );

  return {
    stateByBlock,
    setStateByBlock,
    getBlockState,
    setBlockState,
    resetBlock,
    submitBlock,
  };
}
