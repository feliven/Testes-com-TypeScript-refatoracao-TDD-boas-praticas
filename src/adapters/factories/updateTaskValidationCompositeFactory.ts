import { Validation } from "../interfaces/";
import { RequiredFieldsValidation, ValidationComposite, ObjectIdValidation } from "../validations/";

export const updateTaskValidationCompositeFactory = (): ValidationComposite => {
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
