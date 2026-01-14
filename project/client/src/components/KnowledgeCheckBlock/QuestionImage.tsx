import React from "react";

interface QuestionImageProps {
  url: string;
  title: string;
}

export function QuestionImage({ url, title }: QuestionImageProps) {
  if (!url) return null;

  return (
    <img
      className="kc__img"
      src={url}
      alt={title ? `Question image for: ${title}` : "Question image"}
    />
  );
}
