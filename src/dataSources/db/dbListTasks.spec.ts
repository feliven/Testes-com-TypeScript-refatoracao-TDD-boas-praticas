import { Task } from "../../entities/task";
import { ListTasksRepository } from "../../usecases";
import { DbListTasks } from "./dbListTasks";

describe("DB ListTasks", () => {
  interface SutTypes {
    sut: DbListTasks;
    repositoryStub: ListTasksRepository;
  }

  const makeSut = (): SutTypes => {
    const repositoryStub = makeRepository();
    const sut = makeDbListTasks(repositoryStub);

    return { sut, repositoryStub };
  };

  const makeRepository = (): ListTasksRepository => {
    class RepositoryStub implements ListTasksRepository {
      async list(): Promise<Task[]> {
        return makeFakeTasks();
      }
    }

    return new RepositoryStub();
  };

  const makeDbListTasks = (repository: ListTasksRepository): DbListTasks => {
    return new DbListTasks(repository);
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

  it("deve chamar ListTasksRepository", async () => {
    const { sut, repositoryStub } = makeSut();
    const repoSpy = vi.spyOn(repositoryStub, "list");
    const sutSpy = vi.spyOn(sut, "list");
    await sut.list();

    expect(sutSpy).toHaveBeenCalled();
    expect(repoSpy).toHaveBeenCalled();
  });

  it("deve retornar tarefas em caso de sucesso", async () => {
    const { sut } = makeSut();
    const sutSpy = vi.spyOn(sut, "list");
    const tasks = await sut.list();

    expect(sutSpy).toHaveBeenCalled();
    expect(tasks).toEqual(makeFakeTasks());
  });

  it("deve lançar um erro se ListTasksRepository lançar um erro", async () => {
    const { sut, repositoryStub } = makeSut();
    const repoSpy = vi.spyOn(repositoryStub, "list").mockThrowOnce(new Error());
    const sutSpy = vi.spyOn(sut, "list");

    const tasksPromise = sut.list();

    await expect(tasksPromise).rejects.toThrow();
    expect(sutSpy).toHaveBeenCalled();
    expect(repoSpy).toHaveBeenCalled();
  });
});
