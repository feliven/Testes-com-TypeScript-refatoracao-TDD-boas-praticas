import { ObjectId } from "mongodb";
import { Task } from "../../../entities/task";
import { TaskMongoRepository } from "./taskMongoRepository";
import { MongoManager } from "../../config/mongoManager";

declare global {
  var __MONGO_URI__: string;
}

describe("TaskMongoRepository", () => {
  const client = MongoManager.getInstance();

  beforeAll(async () => {
    await client.connect(globalThis.__MONGO_URI__);
  });

  // afterAll(async () => {
  //   await client.close();
  // });

  const makeSut = (): TaskMongoRepository => {
    return new TaskMongoRepository();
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

  it("deve se conectar ao MongoDB", async () => {
    const dbTest = client.getCollection("test");
    const result = await dbTest.find().toArray();

    expect(result).toBeDefined();
  });

  describe("add()", () => {
    it("deve retornar a tarefa em caso de sucesso", async () => {
      const sut = makeSut();
      const newTask = makeOneFakeTask();

      const task = await sut.add(newTask);

      expect(task.id).toBeTruthy();
      expect(task.title).toEqual(newTask.title);
      expect(task.description).toEqual(newTask.description);
      expect(task.date).toEqual(newTask.date);
    });
  });

  describe("delete()", () => {
    it("deve retornar a tarefa em caso de sucesso", async () => {
      const sut = makeSut();
      const taskToDelete = await sut.add(makeOneFakeTask());

      const task = await sut.delete({ id: new ObjectId(taskToDelete.id) });

      expect(task.id).toBeTruthy();
      expect(task.title).toEqual(taskToDelete.title);
      expect(task.description).toEqual(taskToDelete.description);
      expect(task.date).toEqual(taskToDelete.date);
    });
  });

  describe("list()", () => {
    it("deve retornar as tarefas em caso de sucesso", async () => {
      const sut = makeSut();

      let listTasks = await sut.list();

      expect(listTasks).toBeDefined();

      if (listTasks.length) {
        expect(listTasks[0]).toBeDefined();
      }
    });
  });
});
