import { ObjectId } from "mongodb";
import { Validation } from "../interfaces/";
import { InvalidParamError } from "../presentations/api/errors/invalid-param-error";

export class ObjectIdValidation implements Validation {
  constructor(private readonly objectId: string) {}

  validate(data: Record<string, string>): Error | void {
    const objectId = data[this.objectId];

    if (!objectId || !ObjectId.isValid(objectId)) {
      return new InvalidParamError(this.objectId);
    }
  }
}
