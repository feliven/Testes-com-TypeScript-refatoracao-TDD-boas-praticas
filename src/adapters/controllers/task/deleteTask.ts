import { ObjectId } from "mongodb";
import { HttpRequest, HttpResponse } from "../../interfaces/http";
import { badRequest, deleted, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";
import { Controller } from "../../interfaces/controller";
import { DeleteTask, DeleteTaskModel } from "../../../usecases/deleteTask";
import { Validation } from "../../interfaces/validations";

export class DeleteTaskController implements Controller {
  constructor(
    private readonly deleteTask: DeleteTask,
    private readonly validation: Validation,
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const error = this.validation.validate(httpRequest.body);

      if (error) {
        return badRequest(error);
      }

      const deletionData: DeleteTaskModel = {
        id: new ObjectId((httpRequest.body as DeleteTaskModel).id),
      };

      const task = await this.deleteTask.delete(deletionData);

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
