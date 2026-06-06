import { HttpResponse } from "../../../interfaces/";
import { ServerError } from "../errors/";

export const badRequest = (error: Error): HttpResponse => ({
  statusCode: 400,
  body: error,
});

export const serverError = (error: Error): HttpResponse => ({
  statusCode: 500,
  body: new ServerError(error.stack as string),
});

export const unknownError = (error: unknown): HttpResponse => ({
  statusCode: 520,
  body: error,
});

export const created = (data: unknown): HttpResponse => ({
  statusCode: 201,
  body: data,
});

export const ok = (data: unknown): HttpResponse => ({
  statusCode: 200,
  body: data,
});

export const noContent = (): HttpResponse => ({
  statusCode: 204,
});

export const deleted = (data: unknown): HttpResponse => ({
  statusCode: 200,
  body: data,
});
