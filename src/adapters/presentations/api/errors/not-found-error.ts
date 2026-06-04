export class NotFoundError extends Error {
  constructor(param: unknown) {
    super(`Not found: ${JSON.stringify(param)}`);
    this.name = "NotFoundError";
  }
}
