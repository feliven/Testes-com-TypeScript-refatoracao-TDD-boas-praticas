export interface HttpResponse<T = unknown> {
  body?: T;
  statusCode: number;
}

export interface HttpRequest<T = unknown> {
  body?: T;
}
