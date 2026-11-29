import { syntheticFeedbackData } from "../../src/content/reviews/syntheticDevData";

interface Env {
  FEEDBACK_TEST_DB?: any;
  DB?: any;
}

interface EventContext<Env, P extends string, Data> {
  request: Request;
  functionPath: string;
  waitUntil: (promise: Promise<any>) => void;
  next: (input?: Request | string, init?: RequestInit) => Promise<Response>;
  env: Env;
  params: Record<P, string | string[]>;
  data: Data;
}

type PagesFunction<Env = unknown, P extends string = string, Data = Record<string, unknown>> = (
  context: EventContext<Env, P, Data>
) => Response | Promise<Response>;

const COMMON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

/**
 * Cloudflare Pages Function: /api/review
 *
 * Single Source of Truth for Review Rotation:
 * - D1 SQLite Database is the sole source of shared state.
 * - No localStorage fallback for database state.
 * - Atomic database operations prevent lost updates across concurrent users.
 * - GET: Reads current_index from D1 and returns the corresponding review.
 * - POST: Atomically advances current_index = (current_index + 1) % 500.
 */
export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.FEEDBACK_TEST_DB || env.DB;
  const total = syntheticFeedbackData?.length || 500;

  // 1. Validate D1 Database Availability
  if (!db) {
    return new Response(
      JSON.stringify({
        success: false,
        error: "DATABASE_UNAVAILABLE",
        message: "Cloudflare D1 binding (FEEDBACK_TEST_DB) is not attached. Please bind your D1 database in Cloudflare Pages.",
      }),
      { status: 503, headers: COMMON_HEADERS }
    );
  }

  // -----------------------------------------------------------------
  // GET: Read current index atomically and return the review
  // -----------------------------------------------------------------
  if (request.method === "GET") {
    try {
      let row = await db
        .prepare("SELECT current_index FROM test_counter WHERE id = 1")
        .first();

      // If table exists but row is missing, seed initial row at 0
      if (!row || typeof row.current_index !== "number") {
        await db
          .prepare(
            "INSERT OR IGNORE INTO test_counter (id, current_index, updated_at) VALUES (1, 0, datetime('now'))"
          )
          .run();
        row = await db
          .prepare("SELECT current_index FROM test_counter WHERE id = 1")
          .first();
      }

      const rawIndex = row && typeof row.current_index === "number" ? row.current_index : 0;
      const index = Math.abs(rawIndex) % total;
      const sample = syntheticFeedbackData[index];

      if (!sample || !sample.text) {
        return new Response(
          JSON.stringify({
            success: false,
            error: "RECORD_NOT_FOUND",
            message: `No review found at index ${index}.`,
          }),
          { status: 404, headers: COMMON_HEADERS }
        );
      }

      return new Response(
        JSON.stringify({
          success: true,
          index,
          total,
          review: sample.text,
          sample,
        }),
        { status: 200, headers: COMMON_HEADERS }
      );
    } catch (err: any) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "D1_QUERY_ERROR",
          message: "Failed to read sequence counter from Cloudflare D1. Ensure migration table test_counter exists.",
          details: err?.message || String(err),
        }),
        { status: 500, headers: COMMON_HEADERS }
      );
    }
  }

  // -----------------------------------------------------------------
  // POST: Atomically increment sequence counter by 1 on copy
  // -----------------------------------------------------------------
  if (request.method === "POST") {
    try {
      // Atomic increment: updates current_index modulo 500 in one atomic statement
      let result = await db
        .prepare(
          `UPDATE test_counter
           SET current_index = (current_index + 1) % 500, updated_at = datetime('now')
           WHERE id = 1
           RETURNING current_index;`
        )
        .first();

      // If no row was updated, insert initial row and increment
      if (!result || typeof result.current_index !== "number") {
        await db
          .prepare(
            "INSERT OR IGNORE INTO test_counter (id, current_index, updated_at) VALUES (1, 0, datetime('now'))"
          )
          .run();

        result = await db
          .prepare(
            `UPDATE test_counter
             SET current_index = (current_index + 1) % 500, updated_at = datetime('now')
             WHERE id = 1
             RETURNING current_index;`
          )
          .first();
      }

      const nextIndex = result?.current_index ?? 0;

      return new Response(
        JSON.stringify({
          success: true,
          nextIndex,
        }),
        { status: 200, headers: COMMON_HEADERS }
      );
    } catch (err: any) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "D1_UPDATE_ERROR",
          message: "Failed to atomically advance sequence counter in Cloudflare D1.",
          details: err?.message || String(err),
        }),
        { status: 500, headers: COMMON_HEADERS }
      );
    }
  }

  return new Response(
    JSON.stringify({
      success: false,
      error: "METHOD_NOT_ALLOWED",
      message: "Method Not Allowed. Use GET to fetch current review or POST to advance sequence.",
    }),
    { status: 405, headers: { ...COMMON_HEADERS, Allow: "GET, POST" } }
  );
};
