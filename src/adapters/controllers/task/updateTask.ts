import { UpdateTask, UpdateTaskModel } from "../../../usecases";
import { Controller, HttpRequest, HttpResponse, Validation } from "../../interfaces";
import { errorHandler } from "../../presentations/api/errorHandler";
import { badRequest, ok } from "../../presentations/api/httpResponses/httpResponses";

export class UpdateTaskController implements Controller {
  constructor(
    private readonly updateTask: UpdateTask,
    private readonly validation: Validation,
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const error = this.validation.validate(httpRequest.body);

      if (error) {
        return badRequest(error);
      }

      const { id, title, description, date } = httpRequest.body as UpdateTaskModel;

      const task = await this.updateTask.update({ id, title, description, date });

      // throw new Error("erro forçado");
      return ok(task);
    } catch (error) {
      return errorHandler(error);
    }
  }
}
