const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type ErrorBody = {
  error: {
    code: string;
    message: string;
    field?: string;
  };
};

function errorResponse(body: ErrorBody, status: number) {
  return Response.json(body, { status });
}

/**
 * Registration endpoint — intentionally NOT implemented.
 *
 * It exists so the form has a real request/response cycle (loading state,
 * server-side validation, honest error feedback) and so the exact seam for
 * real account creation is obvious.
 *
 * It accepts only an email address. It never receives a password, writes
 * nothing, and logs nothing. Real accounts require an established auth
 * library with password hashing (SRS SEC-01) and a PostgreSQL users table.
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return errorResponse(
      {
        error: {
          code: "INVALID_JSON",
          message: "The request body must be valid JSON.",
        },
      },
      400,
    );
  }

  const email =
    typeof payload === "object" && payload !== null && "email" in payload
      ? String((payload as { email?: unknown }).email ?? "").trim()
      : "";

  if (!EMAIL_PATTERN.test(email)) {
    return errorResponse(
      {
        error: {
          code: "INVALID_EMAIL",
          field: "email",
          message: "Enter a valid email address.",
        },
      },
      400,
    );
  }

  return errorResponse(
    {
      error: {
        code: "NOT_IMPLEMENTED",
        message:
          "Registration is not connected to a database, so no account was created. This endpoint is the placeholder where the real registration API will live.",
      },
    },
    501,
  );
}
