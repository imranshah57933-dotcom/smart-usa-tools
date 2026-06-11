import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { sendError } from "../utils/response";
import { env } from "../config/env";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ApiError) {
    sendError(res, err.message, err.errors, err.statusCode);
    return;
  }

  if (err.message === "Not allowed by CORS") {
    sendError(res, "CORS policy violation", [], 403);
    return;
  }

  console.error("[Error]", env.NODE_ENV === "development" ? err : err.message);

  const message =
    env.NODE_ENV === "production"
      ? "An unexpected error occurred"
      : err.message || "An unexpected error occurred";

  sendError(res, message, [], 500);
}
