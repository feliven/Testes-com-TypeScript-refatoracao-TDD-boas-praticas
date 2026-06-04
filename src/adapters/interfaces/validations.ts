export interface Validation {
  validate(data: unknown): Error | void;
}
