import { Validation } from "../interfaces/validations";
import { MissingParamError } from "../presentations/api/errors/missing-param-error";

export class RequiredFieldsValidation implements Validation {
  constructor(private readonly field: string) {}

  validate(data: Record<string, unknown>): Error | void {
    if (!data[this.field]) {
      return new MissingParamError(this.field);
    }
  }
}
