import { ObjectId } from "mongodb";
import { HttpRequest, HttpResponse } from "../../interfaces/http";
import { badRequest, deleted, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";
import { Controller } from "../../interfaces/controller";
import { RemoveTask, RemoveTaskModel } from "../../../usecases/removeTask";
import { Validation } from "../../interfaces/validations";

export class RemoveTaskController implements Controller {
  constructor(
    private readonly removeTask: RemoveTask,
    private readonly validation: Validation,
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const error = this.validation.validate(httpRequest.body);

      if (error) {
        return badRequest(error);
      }

      const deletionData: RemoveTaskModel = {
        id: new ObjectId((httpRequest.body as RemoveTaskModel).id),
      };

      const task = await this.removeTask.remove(deletionData);

      // throw new Error("erro forçado");
      return deleted(task);
    } catch (error) {
      if (error instanceof Error) {
        return serverError(error);
      }
      return unknownError(error);
    }
  }
}
