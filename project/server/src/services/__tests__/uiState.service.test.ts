import { describe, it, expect } from "vitest";
import { isUiStatePayload } from "../uiState.service";

describe("uiState.service", () => {
  describe("isUiStatePayload", () => {
    it("should return true for valid empty payload", () => {
      const payload = { stateByBlock: {} };
      expect(isUiStatePayload(payload)).toBe(true);
    });

    it("should return true for valid payload with block state", () => {
      const payload = {
        stateByBlock: {
          block1: {
            selectedAnswerId: "answer1",
            submitted: true,
            isCorrect: true,
            showWarning: false,
          },
        },
      };
      expect(isUiStatePayload(payload)).toBe(true);
    });

    it("should return true for payload with null values", () => {
      const payload = {
        stateByBlock: {
          block1: {
            selectedAnswerId: null,
            submitted: false,
            isCorrect: null,
            showWarning: false,
          },
        },
      };
      expect(isUiStatePayload(payload)).toBe(true);
    });

    it("should return false for null", () => {
      expect(isUiStatePayload(null)).toBe(false);
    });

    it("should return false for undefined", () => {
      expect(isUiStatePayload(undefined)).toBe(false);
    });

    it("should return false for array", () => {
      expect(isUiStatePayload([])).toBe(false);
    });

    it("should return false for missing stateByBlock", () => {
      expect(isUiStatePayload({})).toBe(false);
    });

    it("should return false for invalid block state", () => {
      const payload = {
        stateByBlock: {
          block1: {
            selectedAnswerId: "answer1",
            // missing other required fields
          },
        },
      };
      expect(isUiStatePayload(payload)).toBe(false);
    });

    it("should return false for wrong type in block state", () => {
      const payload = {
        stateByBlock: {
          block1: {
            selectedAnswerId: 123, // should be string | null
            submitted: true,
            isCorrect: true,
            showWarning: false,
          },
        },
      };
      expect(isUiStatePayload(payload)).toBe(false);
    });
  });
});
