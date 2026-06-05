import { Task } from "../../../entities/task";
import { AddTask, AddTaskModel } from "../../../usecases";
import { HttpRequest, Validation } from "../../interfaces";
import { serverError } from "../../presentations/api/httpResponses/httpResponses";
import { AddTaskController } from "./addTask";

const makeAddTask = (): AddTask => {
  class AddTaskStub implements AddTask {
    async add(_task: AddTaskModel): Promise<Task> {
      return Promise.resolve({
        id: "any_id",
        title: "any_title",
        description: "any_description",
        date: "30/06/2026",
      });
    }
  }

  return new AddTaskStub();
};

const makeValidation = (): Validation => {
  class ValidationStub implements Validation {
    validate(_data: unknown): Error | void {
      return;
    }
  }

  return new ValidationStub();
};

interface SutTypes {
  addTaskStub: AddTask;
  validationStub: Validation;
  sut: AddTaskController;
}

const makeSut = (): SutTypes => {
  const addTaskStub = makeAddTask();
  const validationStub = makeValidation();
  const sut = new AddTaskController(addTaskStub, validationStub);

  return { addTaskStub, validationStub, sut };
};

const makeFakeRequest = (): HttpRequest => {
  return {
    body: {
      title: "any_title",
      description: "any_description",
      date: "30/06/2026",
    },
  };
};

describe("AddTask Controller", () => {
  test("Deve chamar AddTask com valores corretos", async () => {
    const { addTaskStub, sut } = makeSut();
    const addSpy = vi.spyOn(addTaskStub, "add");

    const httpRequest = makeFakeRequest();
    const httpResponse = await sut.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(201);
    expect(addSpy).toHaveBeenCalledWith({
      title: "any_title",
      description: "any_description",
      date: "30/06/2026",
    });
  });

  test("deve chamar Validation com valores corretos", async () => {
    const { validationStub, sut } = makeSut();
    const validateSpy = vi.spyOn(validationStub, "validate");

    const httpRequest = makeFakeRequest();
    await sut.handle(httpRequest);

    expect(validateSpy).toHaveBeenCalledWith(httpRequest.body);
  });

  test("deve retornar 500 se AddTask der erro", async () => {
    const { sut, addTaskStub } = makeSut();

    vi.spyOn(addTaskStub, "add").mockImplementationOnce(async () => {
      return Promise.reject(new Error());
    });

    const httpRequest = makeFakeRequest();

    const httpResponse = await sut.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(500);
    expect(httpResponse).toEqual(serverError(new Error()));
  });
});
