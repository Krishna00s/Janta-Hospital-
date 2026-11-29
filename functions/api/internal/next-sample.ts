import { syntheticFeedbackData } from "../../../src/content/reviews/syntheticDevData";

interface Env {
  FEEDBACK_TEST_DB?: any;
  DB?: any;
  INTERNAL_TEST_SECRET?: string;
  ENVIRONMENT?: string;
  CF_PAGES_BRANCH?: string;
  RESTRICT_TO_PREVIEW?: string;
  ALLOW_PROD_TESTING?: string;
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
 * Cloudflare Pages Function: /api/internal/next-sample
 *
 * Provides protected, atomic sequential access to the 500-item synthetic feedback test dataset.
 *
 * Security & Protocol Constraints:
 * 1. Authentication: Header-only via `X-Internal-Secret` (query parameter auth strictly removed).
 * 2. HTTP Method Separation:
 *    - GET: Read-only status inspection (counter progress, completion state).
 *    - POST: State-changing operation (atomic counter increment and sample delivery).
 *    - All other HTTP methods return 405 Method Not Allowed.
 * 3. Cache Control: `no-store, no-cache, must-revalidate` applied to all responses.
 * 4. Environment Restriction: Restricts test counter operations to protected preview environments.
 * 5. Sequential Invariant: Item 0 on first call, up to item 499 on call 500. Never loops back automatically.
 */
export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  // 1. HTTP Method Validation
  if (request.method !== "GET" && request.method !== "POST") {
    return new Response(
      JSON.stringify({
        error: "Method Not Allowed. Use GET for read-only status or POST to advance counter.",
      }),
      {
        status: 405,
        headers: {
          ...COMMON_HEADERS,
          Allow: "GET, POST",
        },
      }
    );
  }

  // 2. Environment Restriction Check (Preview-Only Protection)
  const isProdBranch = env.CF_PAGES_BRANCH === "main" || env.CF_PAGES_BRANCH === "master";
  const isProdEnv = env.ENVIRONMENT === "production";
  const isStrictPreview = env.RESTRICT_TO_PREVIEW === "true";

  if ((isStrictPreview || isProdBranch || isProdEnv) && env.ALLOW_PROD_TESTING !== "true") {
    return new Response(
      JSON.stringify({
        error: "Forbidden: Synthetic testing infrastructure is strictly restricted to preview environments.",
      }),
      { status: 403, headers: COMMON_HEADERS }
    );
  }

  // 3. Header-Only Authentication (Query Parameter Auth Removed)
  const configuredSecret = env.INTERNAL_TEST_SECRET;
  if (!configuredSecret) {
    return new Response(
      JSON.stringify({
        error: "Server configuration error: INTERNAL_TEST_SECRET is not configured in Cloudflare Pages.",
      }),
      { status: 500, headers: COMMON_HEADERS }
    );
  }

  const providedSecret = request.headers.get("X-Internal-Secret");

  if (!providedSecret || providedSecret !== configuredSecret) {
    return new Response(
      JSON.stringify({
        error: "Unauthorized: Invalid or missing X-Internal-Secret header.",
      }),
      { status: 401, headers: COMMON_HEADERS }
    );
  }

  // 4. D1 Database Binding Verification
  const db = env.FEEDBACK_TEST_DB || env.DB;
  if (!db) {
    return new Response(
      JSON.stringify({
        error: "Database configuration error: D1 binding 'FEEDBACK_TEST_DB' is not attached in Cloudflare Pages.",
      }),
      { status: 500, headers: COMMON_HEADERS }
    );
  }

  try {
    // -------------------------------------------------------------
    // GET: Read-Only Status Check (Does NOT advance counter)
    // -------------------------------------------------------------
    if (request.method === "GET") {
      const current = await db
        .prepare("SELECT current_index, updated_at FROM test_counter WHERE id = 1")
        .first();

      const currentIndex = current ? (current.current_index as number) : 0;
      return new Response(
        JSON.stringify({
          mode: "status",
          currentIndex,
          totalItems: syntheticFeedbackData.length,
          completed: currentIndex >= syntheticFeedbackData.length,
          updatedAt: current?.updated_at || null,
        }),
        { status: 200, headers: COMMON_HEADERS }
      );
    }

    // -------------------------------------------------------------
    // POST: State-Changing Atomic Sequential Advance
    // -------------------------------------------------------------
    // Atomic serialized update:
    // When current_index = 0 -> returns 1 -> item index is 0
    // When current_index = 499 -> returns 500 -> item index is 499
    // When current_index = 500 -> matches 0 rows -> completion signal
    const updateResult = await db
      .prepare(
        `UPDATE test_counter
         SET current_index = current_index + 1, updated_at = datetime('now')
         WHERE id = 1 AND current_index < 500
         RETURNING current_index;`
      )
      .first();

    if (!updateResult) {
      // Completed: all 500 items processed
      return new Response(
        JSON.stringify({
          completed: true,
          message: "Sequential test completed: All 500 items have been processed.",
          totalItems: syntheticFeedbackData.length,
          currentIndex: 500,
        }),
        { status: 200, headers: COMMON_HEADERS }
      );
    }

    const assignedCounterValue = updateResult.current_index as number;
    const itemIndex = assignedCounterValue - 1; // 0-based index

    if (itemIndex < 0 || itemIndex >= syntheticFeedbackData.length) {
      return new Response(
        JSON.stringify({
          completed: true,
          message: "Sequential test completed: Index boundary reached.",
          totalItems: syntheticFeedbackData.length,
          currentIndex: assignedCounterValue,
        }),
        { status: 200, headers: COMMON_HEADERS }
      );
    }

    const sample = syntheticFeedbackData[itemIndex];

    return new Response(
      JSON.stringify({
        success: true,
        completed: false,
        sampleIndex: itemIndex,
        totalItems: syntheticFeedbackData.length,
        remainingItems: syntheticFeedbackData.length - (itemIndex + 1),
        sample,
      }),
      { status: 200, headers: COMMON_HEADERS }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        error: "Internal Server Error",
        details: error?.message || String(error),
      }),
      { status: 500, headers: COMMON_HEADERS }
    );
  }
};
