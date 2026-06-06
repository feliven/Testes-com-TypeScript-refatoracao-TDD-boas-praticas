import {
  AddTaskModel,
  DeleteTaskModel,
  AddTaskRepository,
  DeleteTaskRepository,
  ListTasksRepository,
} from "../../../usecases/";
import { Task } from "../../../entities/task";
import { MongoManager } from "../../config/mongoManager";
import { NotFoundError } from "../../../adapters/presentations/api/errors/";

export class TaskMongoRepository implements AddTaskRepository, DeleteTaskRepository, ListTasksRepository {
  async list(): Promise<Task[]> {
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const response = await taskCollection.find().toArray();

    const tasks: Task[] = [];

    for (let i = 0; i < response.length; i++) {
      const document = response[i];

      if (document === undefined) {
        break;
      }

      const taskObj = {
        title: document.title,
        description: document.description,
        date: document.date,
      } as Task;

      tasks.push(taskObj);
    }

    return tasks;
  }

  async add(taskData: AddTaskModel): Promise<Task> {
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const { insertedId } = await taskCollection.insertOne(taskData);

    const taskById = await taskCollection.findOne({ _id: insertedId });

    if (!taskById) {
      throw new NotFoundError(taskData);
    }

    const task: Task = {
      id: taskById._id.toHexString(),
      title: taskById.title,
      description: taskById.description,
      date: taskById.date,
    };

    return task;
  }

  async delete(taskData: DeleteTaskModel): Promise<Task> {
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const taskById = await taskCollection.findOne({ _id: taskData.id });

    if (!taskById) {
      throw new NotFoundError(taskData);
    }

    const task: Task = {
      id: taskById._id.toHexString(),
      title: taskById.title,
      description: taskById.description,
      date: taskById.date,
    };

    const deleteResponse = await taskCollection.deleteOne({ _id: taskData.id });

    if (deleteResponse.deletedCount === 0) {
      throw new Error("Erro ao remover tarefa");
    }

    return task;
  }
}
