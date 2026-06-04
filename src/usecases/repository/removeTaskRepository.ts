import { Task } from "../../entities/task";
import { RemoveTaskModel } from "../removeTask";

export interface RemoveTaskRepository {
  remove(taskData: RemoveTaskModel): Promise<Task>;
}
