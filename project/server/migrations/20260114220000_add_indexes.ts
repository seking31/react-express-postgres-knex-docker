import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.table("answers", (table) => {
    table.index("knowledgeCheckBlockId", "idx_answers_knowledge_check_block_id");
  });

  await knex.schema.table("knowledgeCheckBlocks", (table) => {
    table.index("questionId", "idx_knowledge_check_blocks_question_id");
  });

  await knex.schema.table("questions", (table) => {
    table.index("mediaId", "idx_questions_media_id");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table("answers", (table) => {
    table.dropIndex("knowledgeCheckBlockId", "idx_answers_knowledge_check_block_id");
  });

  await knex.schema.table("knowledgeCheckBlocks", (table) => {
    table.dropIndex("questionId", "idx_knowledge_check_blocks_question_id");
  });

  await knex.schema.table("questions", (table) => {
    table.dropIndex("mediaId", "idx_questions_media_id");
  });
}
