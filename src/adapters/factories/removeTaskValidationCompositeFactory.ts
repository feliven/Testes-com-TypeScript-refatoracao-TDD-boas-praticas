import { Validation } from "../interfaces/validations";
import { RequiredFieldsValidation } from "../validations/requiredFieldsValidation";
import { ValidationComposite } from "../validations/validationComposite";
import { ObjectIdValidation } from "../validations/objectIdValidation";

export const removeTaskValidationCompositeFactory = (): ValidationComposite => {
  const validations: Validation[] = [];

  // required fields
  for (const field of ["id"]) {
    const reqFieldValidation = new RequiredFieldsValidation(field);
    validations.push(reqFieldValidation);
  }

  // Object ID
  const objectIdValidation = new ObjectIdValidation("id");
  validations.push(objectIdValidation);

  return new ValidationComposite(validations);
};
