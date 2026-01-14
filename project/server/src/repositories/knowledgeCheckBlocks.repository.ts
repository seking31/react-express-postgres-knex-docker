import knex from "../knex.ts";
import type { KnowledgeCheckBlockData } from "../types/index.ts";

export async function findAllWithDetails(): Promise<KnowledgeCheckBlockData[]> {
  const rows = await knex("knowledgeCheckBlocks as kcb")
    .leftJoin("questions as q", "kcb.questionId", "q.id")
    .leftJoin("media as m", "q.mediaId", "m.id")
    .select([
      "kcb.id",
      "kcb.feedback",
      knex.raw(`
        CASE WHEN q.id IS NULL THEN NULL
             ELSE jsonb_build_object('id', q.id, 'text', q.text)
        END as question
      `),
      knex.raw(`
        CASE WHEN m.id IS NULL THEN NULL
             ELSE jsonb_build_object('id', m.id, 'type', m.type, 'url', m.url)
        END as media
      `),
      knex.raw(`
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'id', a.id,
              'text', a.text,
              'isCorrect', a."isCorrect",
              'pos', a.pos
            )
            ORDER BY a.pos
          )
          FROM answers a
          WHERE a."knowledgeCheckBlockId" = kcb.id
        ), '[]'::jsonb) as answers
      `),
    ]);

  return rows as KnowledgeCheckBlockData[];
}
