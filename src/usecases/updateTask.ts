import { ObjectId } from "mongodb";
import { Task } from "../entities/task";

export interface UpdateTaskModel {
  id: ObjectId;
  title?: string;
  description?: string;
  date?: string;
}

export interface UpdateTask {
  update(task: UpdateTaskModel): Promise<Task>;
}
