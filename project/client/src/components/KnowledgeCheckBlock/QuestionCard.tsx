import React, { useMemo } from "react";
import type { KnowledgeCheckBlockData } from "../../types/types";
import type { PerBlockState } from "../../types/uiState.types";
import { AnswerChoice } from "./AnswerChoice";
import { QuestionImage } from "./QuestionImage";
import { FeedbackPanel } from "./FeedbackPanel";
import { ActionButtons } from "./ActionButtons";

interface QuestionCardProps {
  block: KnowledgeCheckBlockData;
  blockState: PerBlockState;
  onSelectAnswer: (answerId: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
}

export function QuestionCard({
  block,
  blockState,
  onSelectAnswer,
  onSubmit,
  onRetry,
}: QuestionCardProps) {
  const { selectedAnswerId, submitted, isCorrect, showWarning } = blockState;

  const groupName = `kc-${block.id}`;
  const title = block.question?.text || "";
  const mediaUrl = block.media?.url || "";
  const errorId = `${groupName}-error`;
  const feedbackId = `${groupName}-feedback`;

  const sortedAnswers = useMemo(
    () => [...block.answers].sort((a, b) => a.pos - b.pos),
    [block.answers]
  );

  const describedBy = [
    showWarning ? errorId : null,
    submitted && block.feedback ? feedbackId : null,
  ]
    .filter(Boolean)
    .join(" ");

  const handleSubmit = () => {
    const selectedAnswer = block.answers.find(
      (a) => a.id === selectedAnswerId
    );
    if (!selectedAnswer) {
      return;
    }
    onSubmit();
  };

  return (
    <section className="kc" aria-labelledby={`${groupName}-title`}>
      {title && (
        <h2 id={`${groupName}-title`} className="kc__title">
          {title}
        </h2>
      )}

      <QuestionImage url={mediaUrl} title={title} />

      <fieldset
        className="kc__choices"
        disabled={submitted}
        aria-invalid={showWarning || undefined}
        aria-describedby={describedBy || undefined}
        aria-required="true"
      >
        <legend className="sr-only">{title || "Knowledge check question"}</legend>

        {sortedAnswers.map((answer) => (
          <AnswerChoice
            key={answer.id}
            answer={answer}
            groupName={groupName}
            isSelected={selectedAnswerId === answer.id}
            isSubmitted={submitted}
            onSelect={() => onSelectAnswer(answer.id)}
          />
        ))}
      </fieldset>

      <ActionButtons
        isSubmitted={submitted}
        isCorrect={isCorrect}
        showWarning={showWarning}
        errorId={errorId}
        onSubmit={handleSubmit}
        onRetry={onRetry}
      />

      {submitted && (
        <FeedbackPanel
          id={feedbackId}
          isCorrect={isCorrect}
          feedback={block.feedback}
        />
      )}
    </section>
  );
}
