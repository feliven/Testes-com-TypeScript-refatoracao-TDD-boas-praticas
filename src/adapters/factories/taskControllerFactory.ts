import { DbAddTask } from "../../dataSources/db/dbAddTask";
import { DbRemoveTask } from "../../dataSources/db/dbRemoveTask";
import { LogErrorMongoRepository } from "../../dataSources/db/repository/logErrorMongoRepository";
import { TaskMongoRepository } from "../../dataSources/db/repository/taskMongoRepository";
import { AddTaskController } from "../controllers/task/addTask";
import { RemoveTaskController } from "../controllers/task/removeTask";
import { LogErrorControllerDecorator } from "../decorators/logErrorDecorator";
import { Controller } from "../interfaces/controller";
import { addTaskValidationCompositeFactory } from "./addTaskValidationCompositeFactory";
import { removeTaskValidationCompositeFactory } from "./removeTaskValidationCompositeFactory";

export const addTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbAddTask = new DbAddTask(taskMongoRepository);
  const addTaskController = new AddTaskController(dbAddTask, addTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(addTaskController, logErrorMongoRepository);
};

export const removeTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbRemoveTask = new DbRemoveTask(taskMongoRepository);
  const removeTaskController = new RemoveTaskController(dbRemoveTask, removeTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(removeTaskController, logErrorMongoRepository);
};
