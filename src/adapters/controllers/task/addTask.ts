import { HttpRequest, HttpResponse } from "../../interfaces/http";
import { InvalidParamError } from "../../presentations/api/errors/invalid-param-error";
import { MissingParamError } from "../../presentations/api/errors/missing-param-error";
import { badRequest, created, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";
import { Controller } from "../../interfaces/controller";
import { DateValidator } from "../../interfaces/dateValidator";
import { AddTask } from "../../../usecases/addTask";

export class AddTaskController implements Controller {
  constructor(
    private readonly addTask: AddTask,
    private readonly dateValidator: DateValidator,
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const requiredFields = ["title", "description", "date"];

      for (const field of requiredFields) {
        if (!httpRequest.body[field]) {
          return badRequest(new MissingParamError(field));
        }
      }
      const { title, description, date } = httpRequest.body;

      const isValid = this.dateValidator.isValid(date);

      if (!isValid) {
        return badRequest(new InvalidParamError("date"));
      }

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
