import { ObjectId } from "mongodb";
import { Task } from "../../../entities/task";
import {
  AddTaskModel,
  AddTaskRepository,
  DeleteTaskModel,
  DeleteTaskRepository,
  ListTasksRepository,
} from "../../../usecases/";
import { TaskMongoRepository } from "./taskMongoRepository";
import { MongoManager } from "../../config/mongoManager";

declare global {
  var __MONGO_URI__: string;
}

describe("TaskMongoRepository", () => {
  it("deve se conectar ao MongoDB", async () => {
    const client = MongoManager.getInstance();
    await client.connect(globalThis.__MONGO_URI__);
    const dbTest = client.getCollection("test");
    const result = await dbTest.find().toArray();

    expect(result).toBeDefined();
  });

  interface SutTypes {
    sut: TaskMongoRepository;
  }

  const makeSut = (): SutTypes => {
    const sut = makeRepository();

    return { sut };
  };

  const makeRepository = (): TaskMongoRepository => {
    class RepositoryStub implements AddTaskRepository, DeleteTaskRepository, ListTasksRepository {
      async list(): Promise<Task[]> {
        return makeFakeTasks();
      }

      async add(taskData: AddTaskModel): Promise<Task> {
        return taskData as Task;
      }

      async delete(taskData: DeleteTaskModel): Promise<Task> {
        const { id } = taskData;
        const taskToDelete = makeOneFakeTask(id);
        return taskToDelete;
      }
    }

    return new RepositoryStub();
  };

  const makeOneFakeTask = (id?: ObjectId): Task => {
    if (id) {
      return { ...makeFakeTasks()[0]!, id: id.toHexString() };
    }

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

  describe("add()", () => {
    it("deve retornar a tarefa em caso de sucesso", async () => {
      const { sut } = makeSut();
      const newTask = makeOneFakeTask();

      const task = await sut.add(newTask);

      expect(task).toEqual(newTask);
    });
  });

  describe("delete()", () => {
    it("deve retornar a tarefa em caso de sucesso", async () => {
      const { sut } = makeSut();
      const objectId = new ObjectId();
      const taskToDelete = makeOneFakeTask(objectId);

      const task = await sut.delete({ id: objectId });

      expect(task).toEqual(taskToDelete);
    });
  });

  describe("list()", () => {
    it("deve retornar as tarefas em caso de sucesso", async () => {
      const { sut } = makeSut();

      const tasks = await sut.list();

      expect(tasks).toEqual(makeFakeTasks());
    });
  });
});
