import { MongoManager } from "../../../../dataSources";
import request from "supertest";
import app from "../config/app";
import { AddTaskModel, UpdateTaskModel } from "../../../../usecases";

describe("TaskRoutes", () => {
  const client = MongoManager.getInstance();

  beforeEach(async () => {
    await client.connect(globalThis.__MONGO_URI__);
  });

  afterEach(async () => {
    await client.close();
  });

  describe("GET", () => {
    it("deve listar 204 se lista estiver vazia", async () => {
      const response = await request(app).get("/api/tasks").set("Accept", "application/json");

      expect(response.status).toEqual(204);
    });
  });

  describe("POST", () => {
    it("deve retornar 500 ao enviar objeto vazio através de rota para criar tarefa", async () => {
      const response = await request(app).post("/api/tasks").set("Accept", "application/json").send();

      expect(response.status).toEqual(500);
    });

    it("deve retornar 201 ao chamar rota para criar tarefa", async () => {
      const task: AddTaskModel = {
        title: "title1",
        description: "desc1",
        date: "01/01/2001",
      };

      const response = await request(app).post("/api/tasks").set("Accept", "application/json").send(task);

      expect(response.status).toEqual(201);
    });
  });

  describe("PUT", () => {
    it("deve retornar 500 ao enviar objeto vazio através de rota para atualizar tarefa", async () => {
      const response = await request(app).put("/api/tasks").set("Accept", "application/json").send();

      expect(response.status).toEqual(500);
    });

    it("deve retornar 200 ao chamar rota para atualizar tarefa", async () => {
      const newTask: AddTaskModel = {
        title: "title1",
        description: "desc1",
        date: "01/01/2001",
      };

      const postResponse = await request(app).post("/api/tasks").set("Accept", "application/json").send(newTask);

      const taskId = postResponse.body.id as string;

      const updatedTask: UpdateTaskModel = {
        id: taskId,
        title: "title2",
      };

      const response = await request(app).put("/api/tasks").set("Accept", "application/json").send(updatedTask);

      expect(response.status).toEqual(200);
    });
  });
});
