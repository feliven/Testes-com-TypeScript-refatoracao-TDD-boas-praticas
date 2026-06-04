import { DateValidatorAdapter } from "../dateValidatorAdapter";
import { Validation } from "../interfaces/validations";
import { DateValidation } from "../validations/dateValidation";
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
  const dateValidator = new DateValidatorAdapter();
  const dateValidation = new DateValidation("date", dateValidator);
  validations.push(dateValidation);

  return new ValidationComposite(validations);
};
