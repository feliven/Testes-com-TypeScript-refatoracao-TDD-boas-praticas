import { DbAddTask } from "../../dataSources/db/dbAddTask";
import { TaskMongoRepository } from "../../dataSources/db/repository/taskMongoRepository";
import { AddTaskController } from "../controllers/task/addTask";
import { DateValidatorAdapter } from "../dateValidatorAdapter";
import { LogErrorControllerDecorator } from "../decorators/logErrorDecorator";

export const taskControllerFactory = () => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbAddTask = new DbAddTask(taskMongoRepository);
  const dateValidatorAdapter = new DateValidatorAdapter();
  const taskController = new AddTaskController(dbAddTask, dateValidatorAdapter);

  return new LogErrorControllerDecorator(taskController);
};
