import React from "react";

interface ActionButtonsProps {
  isSubmitted: boolean;
  isCorrect: boolean | null;
  showWarning: boolean;
  errorId: string;
  onSubmit: () => void;
  onRetry: () => void;
}

export function ActionButtons({
  isSubmitted,
  isCorrect,
  showWarning,
  errorId,
  onSubmit,
  onRetry,
}: ActionButtonsProps) {
  return (
    <div className="kc__actions">
      {isSubmitted && (
        <div className="kc__result" role="status" aria-live="polite">
          {isCorrect ? "Correct" : "Incorrect"}
        </div>
      )}

      {!isSubmitted ? (
        <>
          {showWarning && (
            <div id={errorId} className="error" role="alert">
              Please answer the question to continue.
            </div>
          )}

          <button
            type="button"
            className="kc__actions_button kc__actions_button_submit"
            onClick={onSubmit}
          >
            Submit
          </button>
        </>
      ) : (
        <button
          type="button"
          className="kc__actions_button kc__actions_button_retry"
          onClick={onRetry}
        >
          Take Again
        </button>
      )}
    </div>
  );
}
