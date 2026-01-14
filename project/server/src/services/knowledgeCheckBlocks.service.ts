import { knowledgeCheckBlocksRepository } from "../repositories/index.ts";
import type { KnowledgeCheckBlockData } from "../types/index.ts";

export async function getAllBlocks(): Promise<KnowledgeCheckBlockData[]> {
  return knowledgeCheckBlocksRepository.findAllWithDetails();
}
