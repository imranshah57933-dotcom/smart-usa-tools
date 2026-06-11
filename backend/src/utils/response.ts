import { Response } from "express";

export interface SuccessResponse<T> {
  success: true;
  data: T;
  message: string;
  disclaimer?: string;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errors: string[];
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = "Request completed successfully",
  disclaimer?: string,
  statusCode = 200
): void {
  const body: SuccessResponse<T> = {
    success: true,
    data,
    message,
  };
  if (disclaimer) body.disclaimer = disclaimer;
  res.status(statusCode).json(body);
}

export function sendError(
  res: Response,
  message: string,
  errors: string[] = [],
  statusCode = 400
): void {
  const body: ErrorResponse = {
    success: false,
    message,
    errors,
  };
  res.status(statusCode).json(body);
}
