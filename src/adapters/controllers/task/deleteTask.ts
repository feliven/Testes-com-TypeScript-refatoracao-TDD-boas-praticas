import { HttpRequest, HttpResponse, Controller, Validation } from "../../interfaces/";
import { DeleteTask, DeleteTaskModel } from "../../../usecases/";
import { badRequest, ok } from "../../presentations/api/httpResponses/httpResponses";
import { errorHandler } from "../../presentations/api/errorHandler";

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
        id: (httpRequest.body as DeleteTaskModel).id,
      };

      const task = await this.deleteTask.delete(deletionData);

      // throw new Error("erro forçado");
      return ok(task);
    } catch (error) {
      return errorHandler(error);
    }
  }
}
