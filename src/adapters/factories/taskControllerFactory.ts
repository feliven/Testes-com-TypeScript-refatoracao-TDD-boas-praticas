import { Controller } from "../interfaces/";
import {
  DbAddTask,
  DbDeleteTask,
  DbListTasks,
  DbUpdateTask,
  LogErrorMongoRepository,
  TaskMongoRepository,
} from "../../dataSources/";
import { LogErrorControllerDecorator } from "../decorators/logErrorDecorator";
import { addTaskValidationCompositeFactory } from "./addTaskValidationCompositeFactory";
import { deleteTaskValidationCompositeFactory } from "./deleteTaskValidationCompositeFactory";
import {
  AddTaskController,
  UpdateTaskController,
  DeleteTaskController,
  ListTasksController,
} from "../controllers/task";

export const addTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbAddTask = new DbAddTask(taskMongoRepository);
  const addTaskController = new AddTaskController(dbAddTask, addTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(addTaskController, logErrorMongoRepository);
};

export const updateTaskControllerFactory = (): Controller => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbUpdateTask = new DbUpdateTask(taskMongoRepository);
  const updateTaskController = new UpdateTaskController(dbUpdateTask, addTaskValidationCompositeFactory());
  const logErrorMongoRepository = new LogErrorMongoRepository();

  return new LogErrorControllerDecorator(updateTaskController, logErrorMongoRepository);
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
