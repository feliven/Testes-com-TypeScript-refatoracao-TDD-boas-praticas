import { ObjectId } from "mongodb";
import { Task } from "../entities/task";

export interface RemoveTaskModel {
  id: ObjectId;
}

export interface RemoveTask {
  remove(task: RemoveTaskModel): Promise<Task>;
}
