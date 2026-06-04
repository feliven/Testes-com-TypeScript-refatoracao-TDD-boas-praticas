import { Router } from "express";
import { AddTaskController } from "../../../controllers/task/addTask";
import { expressRouteAdapter } from "../../../expressRouteAdapter";
import { DateValidatorAdapter } from "../../../dateValidatorAdapter";
import { DbAddTask } from "../../../../dataSources/db/dbAddTask";
import { TaskMongoRepository } from "../../../../dataSources/db/repository/taskMongoRepository";

export default (router: Router): void => {
  const taskMongoRepository = new TaskMongoRepository();
  const dbAddTask = new DbAddTask(taskMongoRepository);
  const dateValidatorAdapter = new DateValidatorAdapter();

  const addTaskController = new AddTaskController(dbAddTask, dateValidatorAdapter);

  router.post("/tasks", expressRouteAdapter(addTaskController));
};
