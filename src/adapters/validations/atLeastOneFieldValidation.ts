import { Validation } from "../interfaces/";
import { MissingParamError } from "../presentations/api/errors/";

export class AtLeastOneFieldValidation implements Validation {
  constructor(private readonly fields: string[]) {}

  validate(data: Record<string, unknown>): Error | void {
    const fieldIsAbsent: boolean[] = [];

    for (const field of this.fields) {
      // Check for both undefined/null AND empty strings
      const isAbsent = data[field] === undefined || data[field] === null;
      const isEmpty = data[field] === "";

      // Return error immediately if an existing field is empty
      if (!isAbsent && isEmpty) {
        return new MissingParamError(field);
      }

      fieldIsAbsent.push(isAbsent);
    }
  }
}
