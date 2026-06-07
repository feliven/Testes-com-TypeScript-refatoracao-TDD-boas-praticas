import { Validation } from "../interfaces/";
import { MissingParamError } from "../presentations/api/errors/";

export class AtLeastOneFieldValidation implements Validation {
  constructor(private readonly fields: string[]) {}

  validate(data: Record<string, unknown>): Error | void {
    const fieldIsMissing: boolean[] = [];

    for (const field of this.fields) {
      fieldIsMissing.push(Boolean(data[field]));
    }

    if (
      fieldIsMissing.every((missingField) => {
        missingField === true;
      })
    ) {
      return new MissingParamError(this.fields.join(", "));
    }
  }
}
