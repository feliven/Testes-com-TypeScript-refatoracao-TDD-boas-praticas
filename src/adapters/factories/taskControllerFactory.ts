import { Controller } from "../interfaces/";
import { DbAddTask, DbDeleteTask, DbListTasks, LogErrorMongoRepository, TaskMongoRepository } from "../../dataSources/";
import { AddTaskController } from "../controllers/task/addTask";
import { DeleteTaskController } from "../controllers/task/deleteTask";
import { LogErrorControllerDecorator } from "../decorators/logErrorDecorator";
import { addTaskValidationCompositeFactory } from "./addTaskValidationCompositeFactory";
import { deleteTaskValidationCompositeFactory } from "./deleteTaskValidationCompositeFactory";
import { ListTasksController } from "../controllers/task/listTasks";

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

export const listTasksControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbListTasks = new DbListTasks(taskMongoRepository);
  const listTasksController = new ListTasksController(dbListTasks);
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(listTasksController, logErrorMongoRepository);
};
