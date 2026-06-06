import { ListTasks } from "../../../usecases";
import { Controller, HttpRequest, HttpResponse } from "../../interfaces";
import { noContent, ok, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";

export class ListTasksController implements Controller {
  constructor(private readonly listTasks: ListTasks) {}

  async handle(_httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const tasks = await this.listTasks.list();

      return tasks.length > 0 ? ok(tasks) : noContent();
    } catch (error) {
      if (error instanceof Error) {
        return serverError(error);
      }
      return unknownError(error);
    }
  }
}
