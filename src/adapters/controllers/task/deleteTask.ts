import { ObjectId } from "mongodb";
import { HttpRequest, HttpResponse, Controller, Validation } from "../../interfaces/";
import { DeleteTask, DeleteTaskModel } from "../../../usecases/";
import { badRequest, deleted, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";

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
