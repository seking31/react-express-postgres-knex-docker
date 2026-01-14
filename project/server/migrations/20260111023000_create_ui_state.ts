import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await Promise.all([
    knex.schema.createTable("uiState", (table) => {
      table.string("key").primary();
      table.jsonb("state");
      table.timestamp("updatedAt").defaultTo(knex.fn.now());
    }),
  ]);
}

export async function down(knex: Knex): Promise<void> {
  await Promise.all([knex.schema.dropTable("uiState")]);
}
