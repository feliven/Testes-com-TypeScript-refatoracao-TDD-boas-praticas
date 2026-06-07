import { Task } from "../../entities/task";
import { UpdateTaskModel } from "../updateTask";

export interface UpdateTaskRepository {
  update(taskData: UpdateTaskModel): Promise<Task>;
}
