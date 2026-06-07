import { ObjectId } from "mongodb";
import { Validation } from "../interfaces/";
import { InvalidParamError } from "../presentations/api/errors/invalid-param-error";
import { NotFoundError } from "../presentations/api/errors";

export class ObjectIdValidation implements Validation {
  constructor(private readonly fieldName: string) {}

  validate(data: Record<string, string>): Error | void {
    const objectId = data[this.fieldName];

    if (!objectId) {
      return new NotFoundError(this.fieldName);
    }

    if (!ObjectId.isValid(objectId)) {
      return new InvalidParamError(this.fieldName);
    }
  }
}
