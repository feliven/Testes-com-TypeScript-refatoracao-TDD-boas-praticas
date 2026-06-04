import { DateValidator, Validation } from "../interfaces/";
import { InvalidParamError } from "../presentations/api/errors/";

export class DateValidation implements Validation {
  constructor(
    private readonly field: string,
    private readonly dateValidator: DateValidator,
  ) {}

  validate(data: Record<string, string>): Error | void {
    const date = data[this.field];

    if (!date || !this.dateValidator.isValid(date)) {
      return new InvalidParamError(this.field);
    }
  }
}
