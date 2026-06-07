import { UpdateTask, UpdateTaskModel } from "../../../usecases";
import { Controller, HttpRequest, HttpResponse, Validation } from "../../interfaces";
import { badRequest, ok, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";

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
      if (error instanceof Error) {
        return serverError(error);
      }
      return unknownError(error);
    }
  }
}
