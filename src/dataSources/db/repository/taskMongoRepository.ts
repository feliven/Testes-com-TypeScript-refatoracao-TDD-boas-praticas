import {
  AddTaskModel,
  DeleteTaskModel,
  AddTaskRepository,
  UpdateTaskRepository,
  DeleteTaskRepository,
  ListTasksRepository,
  UpdateTaskModel,
} from "../../../usecases/";
import { Task } from "../../../entities/task";
import { MongoManager } from "../../config/mongoManager";
import { InvalidParamError, NotFoundError } from "../../../adapters/presentations/api/errors/";
import { ObjectId } from "mongodb";

export class TaskMongoRepository
  implements AddTaskRepository, UpdateTaskRepository, DeleteTaskRepository, ListTasksRepository
{
  async list(): Promise<Task[]> {
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const response = await taskCollection.find().toArray();

    const tasks: Task[] = response.map((task) => {
      return {
        id: task._id.toHexString(),
        title: task.title,
        description: task.description,
        date: task.date,
      } as Task;
    });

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

  async update(taskData: UpdateTaskModel): Promise<Task> {
    if (!ObjectId.isValid(taskData.id)) {
      throw new InvalidParamError("id");
    }

    const objectId = new ObjectId(taskData.id);
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const taskById = await taskCollection.findOne({ _id: objectId });

    if (!taskById) {
      throw new NotFoundError(taskData);
    }

    const updatedTask: Omit<Task, "id"> = {
      title: taskData.title ?? taskById.title,
      description: taskData.description ?? taskById.description,
      date: taskData.date ?? taskById.date,
    };

    await taskCollection.updateOne({ _id: objectId }, { $set: updatedTask });

    return { ...updatedTask, id: taskData.id };
  }

  async delete(taskData: DeleteTaskModel): Promise<Task> {
    if (!ObjectId.isValid(taskData.id)) {
      throw new InvalidParamError("id");
    }

    const objectId = new ObjectId(taskData.id);
    const taskCollection = MongoManager.getInstance().getCollection("tasks");

    const taskById = await taskCollection.findOne({ _id: objectId });

    if (!taskById) {
      throw new NotFoundError(taskData);
    }

    const task: Task = {
      id: taskById._id.toHexString(),
      title: taskById.title,
      description: taskById.description,
      date: taskById.date,
    };

    const deleteResponse = await taskCollection.deleteOne({ _id: objectId });

    if (deleteResponse.deletedCount === 0) {
      throw new Error("Erro ao remover tarefa");
    }

    return task;
  }
}
