import { Task } from "../../entities/task";
import { UpdateTaskRepository } from "../../usecases";
import { DbUpdateTask } from "./dbUpdateTask";

describe("DbUpdateTask", () => {
  interface SutTypes {
    sut: DbUpdateTask;
    repositoryStub: UpdateTaskRepository;
  }

  const makeSut = (): SutTypes => {
    const repositoryStub = makeRepository();
    const sut = makeDbUpdateTask(repositoryStub);

    return { sut, repositoryStub };
  };

  const makeRepository = (): UpdateTaskRepository => {
    class RepositoryStub implements UpdateTaskRepository {
      async update(taskData: Task): Promise<Task> {
        return Promise.resolve(taskData);
      }
    }

    return new RepositoryStub();
  };

  const makeDbUpdateTask = (repository: UpdateTaskRepository): DbUpdateTask => {
    return new DbUpdateTask(repository);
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

  it("deve chamar UpdateTaskRepository com valores corretos", async () => {
    const { sut, repositoryStub } = makeSut();
    const repoSpy = vi.spyOn(repositoryStub, "update");
    const sutSpy = vi.spyOn(sut, "update");
    const task = await sut.update(makeOneFakeTask());

    expect(repoSpy).toHaveBeenCalledWith(makeOneFakeTask());
    expect(sutSpy).toHaveBeenCalledWith(makeOneFakeTask());
    expect(task).toEqual(makeOneFakeTask());
  });

  it("deve lançar exceção se UpdateTaskRepository lançar exceção", async () => {
    const { sut, repositoryStub } = makeSut();
    const repoSpy = vi.spyOn(repositoryStub, "update").mockThrowOnce(new Error());
    const sutSpy = vi.spyOn(sut, "update");

    const tasksPromise = sut.update(makeOneFakeTask());

    expect(repoSpy).toHaveBeenCalledWith(makeOneFakeTask());
    expect(sutSpy).toHaveBeenCalledWith(makeOneFakeTask());
    await expect(tasksPromise).rejects.toThrow();
  });
});
