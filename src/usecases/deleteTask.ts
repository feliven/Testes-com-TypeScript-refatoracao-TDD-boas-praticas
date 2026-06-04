import { ObjectId } from "mongodb";
import { Task } from "../entities/task";

export interface DeleteTaskModel {
  id: ObjectId;
}

export interface DeleteTask {
  delete(task: DeleteTaskModel): Promise<Task>;
}
