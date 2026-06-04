import { Validation } from "../interfaces/validations";

export class ValidationComposite implements Validation {
  constructor(private readonly validations: Validation[]) {}
  validate(data: unknown): Error | void {
    for (const validation of this.validations) {
      const error = validation.validate(data);
      if (error) {
        return error;
      }
    }
  }
}
