import { Task } from "../../entities/task";
import { ListTasks, ListTasksRepository } from "../../usecases";

export class DbListTasks implements ListTasks {
  constructor(private readonly listTasksRepository: ListTasksRepository) {}

  async list(): Promise<Task[]> {
    const tasks = await this.listTasksRepository.list();
    return tasks;
  }
}
