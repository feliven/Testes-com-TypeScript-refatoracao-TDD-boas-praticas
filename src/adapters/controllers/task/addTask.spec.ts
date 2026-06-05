import { MongoManager } from "../../../dataSources";
import { Task } from "../../../entities/task";
import { AddTask, AddTaskModel } from "../../../usecases";
import { Validation } from "../../interfaces";
import env from "../../presentations/api/config/env";
import { AddTaskController } from "./addTask";

class AddTaskStub implements AddTask {
  async add(_task: AddTaskModel): Promise<Task> {
    return Promise.resolve({
      id: "any_id",
      title: "any_title",
      description: "any_description",
      date: "30/06/2026",
    });
  }
}

class ValidationStub implements Validation {
  validate(_data: unknown): Error | void {
    return;
  }
}

describe("AddTask Controller", () => {
  test("Deve chamar AddTask com valores corretos", async () => {
    const httpRequest = {
      body: {
        title: "any_title",
        description: "any_description",
        date: "30/06/2026",
      },
    };
    await MongoManager.getInstance().connect(env.mongoUrl);
    const addTaskController = new AddTaskController(new AddTaskStub(), new ValidationStub());

    const httpResponse = await addTaskController.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(201);
    expect((httpResponse.body as AddTaskModel).title).toBe("any_title");
    expect((httpResponse.body as AddTaskModel).description).toBe("any_description");
    expect((httpResponse.body as AddTaskModel).date).toBe("30/06/2026");
  });
});
