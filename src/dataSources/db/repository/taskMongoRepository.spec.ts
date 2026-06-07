import { ObjectId } from "mongodb";
import { Task } from "../../../entities/task";
import { TaskMongoRepository } from "./taskMongoRepository";
import { MongoManager } from "../../config/mongoManager";
import { InvalidParamError, NotFoundError } from "../../../adapters/presentations/api/errors";

describe("TaskMongoRepository", () => {
  const client = MongoManager.getInstance();

  beforeEach(async () => {
    await client.connect(globalThis.__MONGO_URI__);
  });

  afterEach(async () => {
    await client.close();
  });

  const makeSut = (): TaskMongoRepository => {
    return new TaskMongoRepository();
  };

  const makeOneFakeTask = (index: number = 0): Task => {
    return makeFakeTasks()[index]!;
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
    it("deve retornar tarefa em caso de sucesso", async () => {
      const sut = makeSut();
      const newTask = makeOneFakeTask();

      const task = await sut.add(newTask);

      expect(task.id).toBeTruthy();
      expect(task.title).toEqual(newTask.title);
      expect(task.description).toEqual(newTask.description);
      expect(task.date).toEqual(newTask.date);
    });
  });

  describe("update()", () => {
    it("deve atualizar tarefa com sucesso", async () => {
      const sut = makeSut();
      const originalTask = await sut.add(makeOneFakeTask());
      const originalTaskId = new ObjectId(originalTask.id);

      const newTask = { ...makeOneFakeTask(1), id: originalTaskId };

      const updatedTask = await sut.update(newTask);

      expect(updatedTask.id).toBeTruthy();
      expect(updatedTask.title).toEqual(newTask.title);
      expect(updatedTask.description).toEqual(newTask.description);
      expect(updatedTask.date).toEqual(newTask.date);
    });

    it("deve retornar InvalidParamError se ID da tarefa for inválido", async () => {
      const sut = makeSut();
      const originalTaskId = "" as unknown as ObjectId;

      const newTask = { ...makeOneFakeTask(1), id: originalTaskId };

      const updatedTaskPromise = sut.update(newTask);

      await expect(updatedTaskPromise).rejects.toThrow(new InvalidParamError("id"));
    });

    it("deve retornar NotFoundError se nenhuma tarefa for encontrada para atualização", async () => {
      const sut = makeSut();
      const taskId = new ObjectId();

      const newTask = { ...makeOneFakeTask(1), id: taskId };

      const updatedTaskPromise = sut.update(newTask);

      await expect(updatedTaskPromise).rejects.toThrow(new NotFoundError(newTask));
    });
  });

  describe("delete()", () => {
    it("deve retornar tarefa em caso de sucesso", async () => {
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
    beforeEach(async () => {
      const taskCollection = client.getCollection("tasks");
      await taskCollection.deleteMany({});
    });

    it("deve retornar tarefas em caso de sucesso", async () => {
      const sut = makeSut();
      const tasks = makeFakeTasks();

      for (const task of tasks) {
        await sut.add(task);
      }

      let listTasks = await sut.list();

      expect(listTasks).toBeDefined();

      for (let i = 0; i < listTasks.length; i++) {
        expect(listTasks[i]).toBeTruthy();
        expect(listTasks[i]?.title).toEqual(tasks[i]?.title);
        expect(listTasks[i]?.description).toEqual(tasks[i]?.description);
        expect(listTasks[i]?.date).toEqual(tasks[i]?.date);
      }
    });
  });
});
