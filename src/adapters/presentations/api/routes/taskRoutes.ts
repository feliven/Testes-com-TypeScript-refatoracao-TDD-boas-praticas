import { Router } from "express";
import { expressRouteAdapter } from "../../../expressRouteAdapter";
import { addTaskControllerFactory, deleteTaskControllerFactory, listTasksControllerFactory } from "../../../factories/";

export default (router: Router): void => {
  router.get("/tasks", expressRouteAdapter(listTasksControllerFactory()));
  router.post("/tasks", expressRouteAdapter(addTaskControllerFactory()));
  router.delete("/tasks", expressRouteAdapter(deleteTaskControllerFactory()));
};
