import { DateValidator, Validation } from "../interfaces/";
import { InvalidParamError } from "../presentations/api/errors/";

export class DateValidation implements Validation {
  constructor(
    private readonly field: string,
    private readonly dateValidator: DateValidator,
  ) {}

  validate(data: Record<string, string>): Error | void {
    const date = data[this.field];

    const dateIsValid = this.dateValidator.isValid(date);

    if (!dateIsValid) {
      return new InvalidParamError(this.field);
    }
  }
}
