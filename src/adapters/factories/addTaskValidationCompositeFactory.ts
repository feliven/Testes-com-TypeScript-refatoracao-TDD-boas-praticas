import { Validation } from "../interfaces/validations";
import { RequiredFieldsValidation } from "../validations/requiredFieldsValidation";
import { ValidationComposite } from "../validations/validationComposite";

export const addTaskValidationCompositeFactory = (): ValidationComposite => {
  const validations: Validation[] = [];

  // required fields

  for (const field of ["title", "description", "date"]) {
    const reqFieldValidation = new RequiredFieldsValidation(field);
    validations.push(reqFieldValidation);
  }

  // date

  return new ValidationComposite(validations);
};
