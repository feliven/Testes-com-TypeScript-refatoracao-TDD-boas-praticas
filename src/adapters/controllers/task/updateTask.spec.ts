import { Task } from "../../../entities/task";
import { UpdateTask, UpdateTaskModel } from "../../../usecases";
import { Validation, HttpRequest } from "../../interfaces";
import { serverError } from "../../presentations/api/httpResponses/httpResponses";
import { UpdateTaskController } from "./updateTask";

describe("UpdateTaskController", () => {
  interface SutTypes {
    sut: UpdateTaskController;
    validationStub: Validation;
    updateTaskStub: UpdateTask;
  }

  const makeSut = (): SutTypes => {
    const updateTaskStub = makeUpdateTask();
    const validationStub = makeValidation();
    const sut = new UpdateTaskController(updateTaskStub, validationStub);
    return { sut, validationStub, updateTaskStub };
  };

  const makeUpdateTask = (): UpdateTask => {
    class UpdateTaskStub implements UpdateTask {
      async update(_task: UpdateTaskModel): Promise<Task> {
        return Promise.resolve({} as Task);
      }
    }

    return new UpdateTaskStub();
  };

  const makeValidation = (): Validation => {
    class ValidationStub implements Validation {
      validate(_data: unknown): Error | void {
        return;
      }
    }

    return new ValidationStub();
  };

  const makeOneFakeTask = (): Task => {
    return makeFakeTasks()[0]!;
  };

  const makeFakeTasks = (): Task[] => {
    return [
      {
        id: "id1",
        title: "title1",
        description: "desc1",
        date: "01/01/2031",
      },
      {
        id: "id2",
        title: "title2",
        description: "desc3",
        date: "01/01/2042",
      },
    ];
  };

  const makeFakeRequest = (task: Task): HttpRequest => {
    return {
      body: task,
    };
  };

  it("deve retornar 200 em caso de sucesso", async () => {
    const { sut } = makeSut();

    const httpRequest = makeFakeRequest(makeOneFakeTask());
    const httpResponse = await sut.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(200);
  });

  it("deve retornar 500 se UpdateTask for lançado", async () => {
    const { updateTaskStub, sut } = makeSut();
    vi.spyOn(updateTaskStub, "update").mockImplementationOnce(async () => {
      return Promise.reject(new Error());
    });

    const httpRequest = makeFakeRequest(makeOneFakeTask());
    const httpResponse = await sut.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(500);
    expect(httpResponse).toEqual(serverError(new Error()));
  });

  it("deve retornar 400 e body vazio se validação falhar", async () => {
    const { validationStub, sut } = makeSut();
    const validateSpy = vi.spyOn(validationStub, "validate").mockReturnValueOnce(new Error());

    const httpRequest = makeFakeRequest(makeOneFakeTask());
    const responsePromise = sut.handle(httpRequest);

    expect(validateSpy).toHaveBeenCalledWith(httpRequest.body);
    await expect(responsePromise).resolves.toMatchObject({ body: {} });
    await expect(responsePromise).resolves.toMatchObject({ statusCode: 400 });
  });

  it("deve chamar UpdateTask com valores corretos quando apenas uma parte da solicitação for enviada", async () => {
    const { sut, updateTaskStub, validationStub } = makeSut();
    const partialTask = { ...makeOneFakeTask(), description: "" };
    const validateSpy = vi.spyOn(validationStub, "validate");
    const updateSpy = vi.spyOn(updateTaskStub, "update");

    const httpRequest = makeFakeRequest(partialTask);
    const httpResponse = await sut.handle(httpRequest);

    expect(updateSpy).toHaveBeenCalledWith(partialTask);
    expect(validateSpy).toHaveBeenCalledWith(httpRequest.body);
    expect(httpResponse.statusCode).toBe(200);
  });

  it("deve chamar UpdateTask mesmo quando campos obrigatórios não forem enviados", async () => {
    const { sut, updateTaskStub, validationStub } = makeSut();
    const invalidTask: Task = {} as unknown as Task;
    const validateSpy = vi.spyOn(validationStub, "validate");
    const updateSpy = vi.spyOn(updateTaskStub, "update");

    const httpRequest = makeFakeRequest(invalidTask);
    const responsePromise = sut.handle(httpRequest);

    expect(validateSpy).toHaveBeenCalledWith(httpRequest.body);
    await expect(responsePromise).resolves.toMatchObject({ body: {} });
    expect(updateSpy).toHaveBeenCalledWith(invalidTask);
  });

  it("deve chamar UpdateTask com valores corretos quando solicitação completa for enviada", async () => {
    const { sut, updateTaskStub, validationStub } = makeSut();
    const validateSpy = vi.spyOn(validationStub, "validate");
    const updateSpy = vi.spyOn(updateTaskStub, "update");

    const httpRequest = makeFakeRequest(makeOneFakeTask());
    const httpResponse = await sut.handle(httpRequest);

    expect(validateSpy).toHaveBeenCalledWith(httpRequest.body);
    expect(updateSpy).toHaveBeenCalledWith(makeOneFakeTask());
    expect(httpResponse.statusCode).toBe(200);
  });
});
