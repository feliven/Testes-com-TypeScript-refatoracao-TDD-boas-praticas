import { Task } from "../../entities/task";
import { DeleteTask, DeleteTaskModel } from "../../usecases/deleteTask";
import { DeleteTaskRepository } from "../../usecases/repository/deleteTaskRepository";

export class DbDeleteTask implements DeleteTask {
  constructor(private readonly deleteTaskRepository: DeleteTaskRepository) {}

  async delete(taskData: DeleteTaskModel): Promise<Task> {
    const task = await this.deleteTaskRepository.delete(taskData);
    return task;
  }
}
