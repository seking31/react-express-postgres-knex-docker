import React, { useCallback } from "react";
import "./KnowledgeCheckBlock.css";
import type { KnowledgeCheckBlockData } from "../../types/types";
import { useBlockState } from "../../hooks/useBlockState";
import { useUiStatePersistence } from "../../hooks/useUiStatePersistence";
import { QuestionCard } from "./QuestionCard";

interface KnowledgeCheckProps {
  data: KnowledgeCheckBlockData[];
}

export default function KnowledgeCheckBlock({ data }: KnowledgeCheckProps) {
  const {
    stateByBlock,
    setStateByBlock,
    getBlockState,
    setBlockState,
    resetBlock,
    submitBlock,
  } = useBlockState();

  const handleStateLoaded = useCallback(
    (loadedState: Record<string, typeof stateByBlock[string]>) => {
      setStateByBlock(loadedState);
    },
    [setStateByBlock]
  );

  const { hydrated, error } = useUiStatePersistence(stateByBlock, {
    onStateLoaded: handleStateLoaded,
  });

  if (error) {
    console.error("Failed to load UI state:", error);
  }

  if (!hydrated) {
    return <div className="kcList">Loading...</div>;
  }

  return (
    <div className="kcList">
      {data.map((block) => {
        const blockKey = String(block.id);
        const blockState = getBlockState(blockKey);
        const selectedAnswer = block.answers.find(
          (a) => a.id === blockState.selectedAnswerId
        );

        return (
          <QuestionCard
            key={block.id}
            block={block}
            blockState={blockState}
            onSelectAnswer={(answerId) => {
              setBlockState(blockKey, {
                selectedAnswerId: answerId,
                showWarning: false,
              });
            }}
            onSubmit={() => {
              if (!selectedAnswer) {
                setBlockState(blockKey, { showWarning: true });
                return;
              }
              submitBlock(blockKey, Boolean(selectedAnswer.isCorrect));
            }}
            onRetry={() => resetBlock(blockKey)}
          />
        );
      })}
    </div>
  );
}
