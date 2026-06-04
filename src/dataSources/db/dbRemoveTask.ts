import { Task } from "../../entities/task";
import { RemoveTask, RemoveTaskModel } from "../../usecases/removeTask";
import { RemoveTaskRepository } from "../../usecases/repository/removeTaskRepository";

export class DbRemoveTask implements RemoveTask {
  constructor(private readonly removeTaskRepository: RemoveTaskRepository) {}

  async remove(taskData: RemoveTaskModel): Promise<Task> {
    const task = await this.removeTaskRepository.remove(taskData);
    return task;
  }
}
