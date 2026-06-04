import { NotFoundError } from "../../../adapters/presentations/api/errors/not-found-error";
import { Task } from "../../../entities/task";
import { AddTaskModel } from "../../../usecases/addTask";
import { DeleteTaskModel } from "../../../usecases/deleteTask";
import { AddTaskRepository } from "../../../usecases/repository/addTaskRepository";
import { DeleteTaskRepository } from "../../../usecases/repository/deleteTaskRepository";
import { MongoManager } from "../../config/mongoManager";

export class TaskMongoRepository implements AddTaskRepository, DeleteTaskRepository {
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
