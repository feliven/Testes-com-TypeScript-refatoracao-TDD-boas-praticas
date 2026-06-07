import { Task } from "../../entities/task";
import { UpdateTaskRepository } from "../../usecases";
import { UpdateTask, UpdateTaskModel } from "../../usecases/updateTask";

export class DbUpdateTask implements UpdateTask {
  constructor(private readonly updateTaskRepository: UpdateTaskRepository) {}

  async update(taskData: UpdateTaskModel): Promise<Task> {
    const task = await this.updateTaskRepository.update(taskData);
    return task;
  }
}
