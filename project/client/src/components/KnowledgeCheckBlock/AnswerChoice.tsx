import React from "react";
import type { KnowledgeCheckAnswer } from "../../types/types";

interface AnswerChoiceProps {
  answer: KnowledgeCheckAnswer;
  groupName: string;
  isSelected: boolean;
  isSubmitted: boolean;
  onSelect: () => void;
}

export function AnswerChoice({
  answer,
  groupName,
  isSelected,
  isSubmitted,
  onSelect,
}: AnswerChoiceProps) {
  const className =
    isSubmitted && isSelected ? "kc__choice--selected" : "kc__choice";

  const inputId = `${answer.text ?? "answer"}-checkbox`;

  return (
    <label htmlFor={inputId} className={className}>
      <input
        id={inputId}
        type="radio"
        name={groupName}
        value={answer.id}
        checked={isSelected}
        onChange={() => {
          if (!isSubmitted) {
            onSelect();
          }
        }}
      />
      <span>{answer.text ?? ""}</span>
    </label>
  );
}
