import { KnowledgeCheckBlockData } from "../types/types";

export async function fetchKnowledgeCheckBlocks(): Promise<
  KnowledgeCheckBlockData[]
> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("Missing VITE_API_BASE_URL environment variable.");
  }

  const url = new URL("/knowledge-check-blocks", baseUrl).toString();

  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch knowledge check blocks: ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as unknown;

  return data as KnowledgeCheckBlockData[];
}
