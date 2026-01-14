import React from "react";

interface FeedbackPanelProps {
  id: string;
  isCorrect: boolean | null;
  feedback: string | null;
}

export function FeedbackPanel({ id, isCorrect, feedback }: FeedbackPanelProps) {
  return (
    <div id={id} className="kc__feedback" role="status" aria-live="polite">
      <p className="sr-only">{isCorrect ? "Correct" : "Incorrect"}</p>
      {feedback && <p>{feedback}</p>}
    </div>
  );
}
