import { DbAddTask } from "../../dataSources/db/dbAddTask";
import { DbDeleteTask } from "../../dataSources/db/dbDeleteTask";
import { LogErrorMongoRepository } from "../../dataSources/db/repository/logErrorMongoRepository";
import { TaskMongoRepository } from "../../dataSources/db/repository/taskMongoRepository";
import { AddTaskController } from "../controllers/task/addTask";
import { DeleteTaskController } from "../controllers/task/deleteTask";
import { LogErrorControllerDecorator } from "../decorators/logErrorDecorator";
import { Controller } from "../interfaces/controller";
import { addTaskValidationCompositeFactory } from "./addTaskValidationCompositeFactory";
import { deleteTaskValidationCompositeFactory } from "./deleteTaskValidationCompositeFactory";

export const addTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbAddTask = new DbAddTask(taskMongoRepository);
  const addTaskController = new AddTaskController(dbAddTask, addTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(addTaskController, logErrorMongoRepository);
};

export const deleteTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbDeleteTask = new DbDeleteTask(taskMongoRepository);
  const deleteTaskController = new DeleteTaskController(dbDeleteTask, deleteTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(deleteTaskController, logErrorMongoRepository);
};
