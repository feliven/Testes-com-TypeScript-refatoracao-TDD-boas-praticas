import { Validation } from "../interfaces/";
import {
  AtLeastOneFieldValidation,
  RequiredFieldsValidation,
  ValidationComposite,
  ObjectIdValidation,
} from "../validations/";

export const updateTaskValidationCompositeFactory = (): ValidationComposite => {
  const validations: Validation[] = [];

  // required fields
  for (const field of ["id"]) {
    const reqFieldValidation = new RequiredFieldsValidation(field);
    validations.push(reqFieldValidation);
  }

  // at least one is required
  const atLeastOneFieldValidation = new AtLeastOneFieldValidation(["title", "description", "date"]);
  validations.push(atLeastOneFieldValidation);

  // Object ID
  const objectIdValidation = new ObjectIdValidation("id");
  validations.push(objectIdValidation);

  return new ValidationComposite(validations);
};
