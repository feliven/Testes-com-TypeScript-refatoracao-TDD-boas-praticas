import { HttpRequest, HttpResponse } from "../../interfaces/http";
import { badRequest, created, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";
import { Controller } from "../../interfaces/controller";
import { AddTask, AddTaskModel } from "../../../usecases/addTask";
import { Validation } from "../../interfaces/validations";

export class AddTaskController implements Controller {
  constructor(
    private readonly addTask: AddTask,
    private readonly validation: Validation,
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const error = this.validation.validate(httpRequest.body);

      if (error) {
        return badRequest(error);
      }

      const { title, description, date } = httpRequest.body as AddTaskModel;

      const task = await this.addTask.add({ title, description, date });

      // throw new Error("erro forçado");
      return created(task);
    } catch (error) {
      if (error instanceof Error) {
        return serverError(error);
      }
      return unknownError(error);
    }
  }
}
