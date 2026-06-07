import { Task } from "../../../entities/task";
import { UpdateTask, UpdateTaskModel } from "../../../usecases";
import { Validation, HttpRequest } from "../../interfaces";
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

  const makeFakeRequest = (): HttpRequest => {
    return {
      body: {
        title: "any_title",
        description: "any_description",
        date: "30/06/2026",
      },
    };
  };

  it.only("Deve retornar 200 em caso de sucesso", async () => {
    const { updateTaskStub, sut } = makeSut();
    const updateSpy = vi.spyOn(updateTaskStub, "update");

    const httpRequest = makeFakeRequest();
    const httpResponse = await sut.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(200);
  });
  it("Deve retornar 500 se UpdateTask for lançado", async () => {});
  it("Deve retornar 400 se a validação falhar", async () => {});
  it("Deve chamar UpdateTask com os valores corretos quando apenas uma parte da solicitação for enviada", async () => {});
  it("Deve chamar UpdateTask com os valores corretos quando a solicitação completa for enviada", async () => {});
});
