import { HttpResponse } from "../../interfaces";
import { NotFoundError } from "./errors";
import { badRequest, serverError, unknownError } from "./httpResponses/httpResponses";

export const errorHandler = (error: unknown): HttpResponse => {
  if (error instanceof NotFoundError) {
    return badRequest(error);
  }
  if (error instanceof Error) {
    return serverError(error);
  }
  return unknownError(error);
};
