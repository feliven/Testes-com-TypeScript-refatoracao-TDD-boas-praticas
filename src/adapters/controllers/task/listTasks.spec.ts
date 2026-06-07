import { Task } from "../../../entities/task";
import { ListTasks } from "../../../usecases";
import { noContent, ok, serverError, unknownError } from "../../presentations/api/httpResponses/httpResponses";
import { ListTasksController } from "./listTasks";

interface SutTypes {
  sut: ListTasksController;
  listTasksStub: ListTasks;
}

const makeListTasks = (): ListTasks => {
  class ListTasksStub implements ListTasks {
    async list(): Promise<Task[]> {
      return Promise.resolve(makeFakeTasks());
    }
  }

  return new ListTasksStub();
};

const makeSut = (): SutTypes => {
  const listTasksStub = makeListTasks();

  const sut = new ListTasksController(listTasksStub);
  return { sut, listTasksStub };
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

describe("ListTasks Controller", () => {
  it("deve retornar 204 se lista estiver vazia", async () => {
    const { sut, listTasksStub } = makeSut();
    vi.spyOn(listTasksStub, "list").mockImplementationOnce(() => {
      return Promise.resolve([]);
    });
    const tasks = await sut.handle({});

    expect(tasks).toEqual(noContent());
  });

  it("deve retornar 200 com lista de tarefas", async () => {
    const { sut } = makeSut();
    const tasks = await sut.handle({});

    expect(tasks).toEqual(ok(makeFakeTasks()));
  });

  it("deve verificar se funcionalidade que lista de tarefas é chamada corretamente", async () => {
    const { sut, listTasksStub } = makeSut();
    const listSpy = vi.spyOn(listTasksStub, "list");

    await sut.handle({});

    expect(listSpy).toHaveBeenCalled();
  });

  it("deve retornar 500 ou 520 se acontecer algum erro", async () => {
    const { sut, listTasksStub } = makeSut();
    const listSpy = vi.spyOn(listTasksStub, "list").mockReturnValueOnce(Promise.reject(new Error()));
    const httpResponse = await sut.handle({});

    expect(listSpy).toHaveBeenCalled();
    expect(httpResponse.statusCode).toBeOneOf([500, 520]);
    expect(httpResponse).toBeOneOf([serverError(new Error()), unknownError(new Error())]);
  });
});
