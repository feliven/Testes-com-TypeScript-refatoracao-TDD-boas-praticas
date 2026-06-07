import { MongoManager } from "../../../../dataSources";
import request from "supertest";
import app from "../config/app";

describe("TaskRoutes", () => {
  const client = MongoManager.getInstance();

  beforeEach(async () => {
    await client.connect(globalThis.__MONGO_URI__);
  });

  afterEach(async () => {
    await client.close();
  });

  describe("GET", () => {
    it("deve listar 204 se a lista estiver vazia", async () => {
      const response = await request(app).get("/api/tasks").set("Accept", "application/json");

      expect(response.status).toEqual(204);
    });
  });

  describe("PUT", () => {
    it("Deve retornar 204 ao chamar a rota para atualizar a tarefa", async () => {});
  });
});
