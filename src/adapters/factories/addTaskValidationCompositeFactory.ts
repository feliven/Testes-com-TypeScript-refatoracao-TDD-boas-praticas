import { DateValidatorAdapter } from "../dateValidatorAdapter";
import { Validation } from "../interfaces/";
import { DateValidation, RequiredFieldsValidation, ValidationComposite } from "../validations/";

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
