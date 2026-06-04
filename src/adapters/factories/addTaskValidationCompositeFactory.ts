import { Validation } from "../interfaces/validations";
import { ValidationComposite } from "../validations/validationComposite";

export const addTaskValidationCompositeFactory = (): ValidationComposite => {
  const validations: Validation[] = [];

  // required fields

  // date

  return new ValidationComposite(validations);
};
