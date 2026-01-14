import { renderHook, act } from "@testing-library/react";
import { useBlockState } from "../useBlockState";
import { DEFAULT_BLOCK_STATE } from "../../types/uiState.types";

describe("useBlockState", () => {
  it("should initialize with empty state", () => {
    const { result } = renderHook(() => useBlockState());
    expect(result.current.stateByBlock).toEqual({});
  });

  it("should initialize with provided initial state", () => {
    const initialState = {
      block1: { ...DEFAULT_BLOCK_STATE, selectedAnswerId: "answer1" },
    };
    const { result } = renderHook(() => useBlockState(initialState));
    expect(result.current.stateByBlock).toEqual(initialState);
  });

  it("should return default state for unknown block", () => {
    const { result } = renderHook(() => useBlockState());
    const blockState = result.current.getBlockState("unknown");
    expect(blockState).toEqual(DEFAULT_BLOCK_STATE);
  });

  it("should update block state partially", () => {
    const { result } = renderHook(() => useBlockState());

    act(() => {
      result.current.setBlockState("block1", { selectedAnswerId: "answer1" });
    });

    expect(result.current.getBlockState("block1").selectedAnswerId).toBe("answer1");
    expect(result.current.getBlockState("block1").submitted).toBe(false);
  });

  it("should reset block to default state", () => {
    const initialState = {
      block1: {
        selectedAnswerId: "answer1",
        submitted: true,
        isCorrect: true,
        showWarning: false,
      },
    };
    const { result } = renderHook(() => useBlockState(initialState));

    act(() => {
      result.current.resetBlock("block1");
    });

    expect(result.current.getBlockState("block1")).toEqual(DEFAULT_BLOCK_STATE);
  });

  it("should submit block with correct status", () => {
    const { result } = renderHook(() => useBlockState());

    act(() => {
      result.current.setBlockState("block1", { selectedAnswerId: "answer1" });
    });

    act(() => {
      result.current.submitBlock("block1", true);
    });

    const blockState = result.current.getBlockState("block1");
    expect(blockState.submitted).toBe(true);
    expect(blockState.isCorrect).toBe(true);
    expect(blockState.showWarning).toBe(false);
  });
});
