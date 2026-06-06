import { Task } from "../../entities/task";
import { ListTasks, ListTasksRepository } from "../../usecases";

export class DbListTasks implements ListTasks {
  constructor(private readonly listTasksRepository: ListTasksRepository) {}

  async list(): Promise<Task[]> {
    try {
      const tasks = await this.listTasksRepository.list();
      return tasks;
    } catch (error) {
      throw error;
    }
  }
}
