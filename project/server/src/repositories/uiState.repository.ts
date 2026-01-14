import knex from "../knex.ts";
import type { UiStatePayload } from "../types/index.ts";

export async function findByKey(key: string): Promise<UiStatePayload | null> {
  const row = await knex("uiState").select("state").where({ key }).first();

  if (!row?.state) {
    return null;
  }

  return row.state as UiStatePayload;
}

export async function upsert(key: string, state: UiStatePayload): Promise<void> {
  await knex("uiState")
    .insert({
      key,
      state,
      updatedAt: knex.fn.now(),
    })
    .onConflict("key")
    .merge({
      state,
      updatedAt: knex.fn.now(),
    });
}
